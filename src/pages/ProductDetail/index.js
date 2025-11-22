import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProduct, getComments, createComment } from "../../services/Api";
import { getImageProduct } from "../../shared/ultils";
import moment from "moment";
const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});
  const [comments, setComments] = useState([]);
  const [inputComment, setInputComment] = useState({});
  const [commentId, setCommentId] = useState("")

  const changeInput = (e) => {
    const { name, value } = e.target;
    setInputComment({ ...inputComment, [name]: value });
  };

  const clickComment = () => {
    createComment(id, inputComment)
    .then(({data}) => {
      if (data.status=="success") {
        setInputComment({})
        setCommentId(data.data._id)
      }
    })
    .catch((error) => console.log(error))
  }
  useEffect(() => {
    getProduct(id)
      .then(({ data }) => setProduct(data.data))
      .catch((error) => console.log(error));

    getComments(id, {
      params: {
        limit: 5,
        sort: -1,
      },
    })
      .then(({ data }) => setComments(data.data))
      .catch((error) => console.log(error));
  },[commentId]);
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
                <li id="price-number">{product?.price}</li>
                <li
                  id="status"
                  className={product?.is_stock ? "" : "text-danger"}
                >
                  {product?.is_stock ? "Còn hàng" : "Hết hàng"}
                </li>
              </ul>
              <div id="add-cart">
                <a href="#">Mua ngay</a>
              </div>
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
                <button type="button" onClick={clickComment} name="sbm" className="btn btn-primary">
                  Gửi
                </button>
              </form>
            </div>
          </div>
          {/*	End Comment	*/}
          {/*	Comments List	*/}
          <div id="comments-list" className="row">
            <div className="col-lg-12 col-md-12 col-sm-12">
              {comments?.map((item, index) => {
                return (
                  <div key={index} className="comment-item">
                    <ul>
                      <li>
                        <b>{item.name}</b>
                      </li>
                      <li>
                        {moment(item.createdAt).format("DD-MM-YYYY H:m:s")}
                      </li>
                      <li>
                        <p>{item.content}</p>
                      </li>
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
          {/*	End Comments List	*/}
        </div>
        {/*	End Product	*/}
        <div id="pagination">
          <ul className="pagination">
            <li className="page-item">
              <a className="page-link" href="#">
                Trang trước
              </a>
            </li>
            <li className="page-item active">
              <a className="page-link" href="#">
                1
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                2
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                3
              </a>
            </li>
            <li className="page-item">
              <a className="page-link" href="#">
                Trang sau
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default ProductDetail;
