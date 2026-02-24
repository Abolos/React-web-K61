import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  useParams,
  useNavigate,
  useSearchParams,
  useLocation,
  Link,
} from "react-router-dom";
import { getProduct, getComments, createComment } from "../../services/Api";
import { getImageProduct } from "../../shared/ultils";
import { formatDate } from "../../shared/ultils";
import { formatPrice } from "../../shared/ultils";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux-setup/reducers/cart";
import Loading from "../../shared/components/Loading/Loading";
import PopupAv from "../../shared/PopupAv/PopupAv";

const ProductDetail = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [comments, setComments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [inputComment, setInputComment] = useState({});
  const [commentId, setCommentId] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const observer = useRef();
  const lastCommentElementRef = useRef();

  const checkPageNumber = (e, item) => {
    if (item === "...") {
      return e.preventDefault();
    }
    return;
  };

  const changeInput = (e) => {
    const { name, value } = e.target;
    setInputComment({ ...inputComment, [name]: value });
  };

  const ClickAddToCat = async (type) => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 500));

      dispatch(
        addToCart({
          prd_id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
          qty: 1,
        })
      );

      if (type === "buy-now") {
        navigate("/cart");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  const clickComment = () => {
    createComment(id, inputComment)
      .then(({ data }) => {
        if (data.status == "success") {
          setInputComment({});
          setCommentId(data.data._id);
          // Reset để load lại từ đầu khi có comment mới
          setComments([]);
          setPage(1);
          setHasMore(true);
        }
      })
      .catch((error) => console.log(error));
  };

  // Hàm fetch comments với infinite scroll
  const fetchComments = useCallback(async (pageNum, isLoadMore = false) => {
    if (isLoadMore) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
    }

    try {
      const response = await getComments(id, {
        params: {
          limit: 5,
          sort: -1,
          page: pageNum,
        },
      });

      const { data } = response;
      
      if (data.data.length === 0) {
        setHasMore(false);
        return;
      }

      if (pageNum === 1) {
        // Trang đầu tiên - thay thế toàn bộ
        setComments(data.data);
      } else {
        // Các trang tiếp theo - thêm vào cuối
        setComments(prev => [...prev, ...data.data]);
      }

      // Kiểm tra xem còn dữ liệu không dựa trên tổng số trang
      if (data.pages && data.pages.totalPages) {
        setHasMore(pageNum < data.pages.totalPages);
      } else {
        // Fallback nếu API không trả về totalPages
        setHasMore(data.data.length === 5);
      }
    } catch (error) {
      console.error("Error fetching comments:", error);
      setHasMore(false);
    } finally {
      if (isLoadMore) {
        setIsLoadingMore(false);
      } else {
        setIsLoading(false);
      }
    }
  }, [id]);

  // Intersection Observer callback
  const lastCommentRef = useCallback(node => {
    if (isLoading || isLoadingMore) return;
    
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        const nextPage = page + 1;
        setPage(nextPage);
        fetchComments(nextPage, true);
      }
    }, {
      root: null, 
      rootMargin: '100px',
      threshold: 0.1
    });
    
    if (node) observer.current.observe(node);
  }, [isLoading, isLoadingMore, hasMore, page, fetchComments]);

  // Load product và comments ban đầu
  useEffect(() => {
    getProduct(id)
      .then(({ data }) => setProduct(data.data))
      .catch((error) => console.log(error));

    fetchComments(1);
  }, [id, commentId]);

  // Cleanup observer khi unmount
  useEffect(() => {
    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, []);

  return (
    <>
      <div>
        {/*	List Product	*/}
        <div id="product">
          <div id="product-head" className="row">
            <div id="product-img" className="col-lg-6 col-md-6 col-sm-12">
              <img src={`${getImageProduct(product?.image)}`} />
            </div>
            <div id="product-details" className="col-lg-6 col-md-6 col-sm-12">
              <h1>{product?.name}</h1>
              <ul>
                <li>
                  <span>Bảo hành:</span> 12 Tháng
                </li>
                <li>
                  <span>Đi kèm:</span> {product?.accessories}
                </li>
                <li>
                  <span>Tình trạng:</span> {product?.status}
                </li>
                <li>
                  <span>Khuyến Mại:</span> Dán Màn Hình 3 lớp
                </li>
                <li id="price">Giá Bán (chưa bao gồm VAT)</li>
                <li id="price-number">{formatPrice(product?.price)}</li>
                <li
                  id="status"
                  className={product?.is_stock ? "" : "text-danger"}
                >
                  {product?.is_stock ? "Còn hàng" : "Hết hàng"}
                </li>
              </ul>
              {product?.is_stock && (
                <div id="add-cart">
                  <button
                    onClick={() => ClickAddToCat("buy-now")}
                    className="btn btn-warning mr-2"
                  >
                    Mua ngay
                  </button>

                  <button onClick={ClickAddToCat} className="btn btn-info">
                    Thêm vào giỏ hàng
                  </button>
                </div>
              )}
            </div>
          </div>
          <div id="product-body" className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <h3>Đánh giá về {product?.name}</h3>
              <p>{product?.details}</p>
            </div>
          </div>
          {/*	Comment	*/}
          <div id="comment" className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              <h3>Bình luận sản phẩm</h3>
              <form method="post">
                <div className="form-group">
                  <label>Tên:</label>
                  <input
                    onChange={changeInput}
                    name="name"
                    required
                    type="text"
                    className="form-control"
                    value={inputComment?.name || ""}
                  />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    onChange={changeInput}
                    name="email"
                    value={inputComment?.email || ""}
                    required
                    type="email"
                    className="form-control"
                    id="pwd"
                  />
                </div>
                <div className="form-group">
                  <label>Nội dung:</label>
                  <textarea
                    onChange={changeInput}
                    name="content"
                    required
                    rows={8}
                    className="form-control"
                    value={inputComment?.content || ""}
                  />
                </div>
                <button
                  type="button"
                  onClick={clickComment}
                  name="sbm"
                  className="btn btn-primary"
                >
                  Gửi
                </button>
              </form>
            </div>
          </div>
          {/*	End Comment	*/}
          {/*	Comments List	*/}
          <div id="comments-list" className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              {isLoading ? (
                <Loading />
              ) : (
                <>
                  {comments?.map((item, index) => {
                    // Gắn ref vào phần tử comment cuối cùng
                    if (comments.length === index + 1) {
                      return (
                        <div 
                          key={index} 
                          ref={lastCommentRef}
                          className="comment-item"
                        >
                          <ul>
                            <li>
                              <b>{item.name}</b>
                            </li>
                            <li>{formatDate(item.createdAt)}</li>
                            <li>
                              <p>{item.content}</p>
                            </li>
                          </ul>
                        </div>
                      );
                    }
                    
                    return (
                      <div key={index} className="comment-item">
                        <ul>
                          <li>
                            <b>{item.name}</b>
                          </li>
                          <li>{formatDate(item.createdAt)}</li>
                          <li>
                            <p>{item.content}</p>
                          </li>
                        </ul>
                      </div>
                    );
                  })}
                  
                  {/* Loading indicator khi đang tải thêm */}
                  {isLoadingMore && (
                    <div className="text-center my-3">
                      <div className="spinner-border text-primary" role="status">
                        <span className="sr-only">Đang tải...</span>
                      </div>
                      <p className="mt-2">Đang tải thêm bình luận...</p>
                    </div>
                  )}
                  
                  {/* Thông báo khi hết bình luận */}
                  {!hasMore && comments.length > 0 && (
                    <div className="text-center my-4 p-3 bg-light rounded">
                      <p className="mb-0">Đã hiển thị tất cả bình luận</p>
                    </div>
                  )}
                  
                  {/* Thông báo khi không có bình luận */}
                  {!isLoading && !isLoadingMore && comments.length === 0 && (
                    <div className="text-center my-4 p-3 bg-light rounded">
                      <p className="mb-0">Chưa có bình luận nào. Hãy là người đầu tiên bình luận!</p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
          {/*	End Comments List	*/}
        </div>
        {/*	End Product	*/}
      </div>
      <PopupAv imgUrl="https://th.bing.com/th/id/R.6ec4fe08821fdfdf018084c9796d445a?rik=kR3B4Ezd8lAtQg&pid=ImgRaw&r=0"/>
    </>
  );
};

export default ProductDetail;