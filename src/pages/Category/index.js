import React, { useEffect, useState } from "react";
import { getProductCategory } from "../../services/Api";
import ProductItems from "../../shared/components/product-items";
import {
  useParams,
  Link,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import { getCategory } from "../../services/Api";
import pagination from "../../shared/ultils/pagination";
import { buildUrlPagination } from "../../shared/ultils";
import Loading from "../../shared/components/Loading/Loading";
import PopupAv from "../../shared/PopupAv/PopupAv";

const Category = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isLoading, setIsLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState({});
  const [totalItems, setTotalItems] = useState(0);
  const { id } = useParams();
  const [pages, setPages] = useState({});
  const { pathname, search } = location;
  const page = searchParams.get("page") || 1;
  const checkPageNumber = (e, item) => {
    if (item === "...") {
      return e.preventDefault();
    }
    return;
  };
  useEffect(() => {
    getProductCategory(id, {
      params: {
        limit: 9,
        page,
      },
    })
      .then(({ data }) => {
        setProducts(data.data);
        setTotalItems(data.pages.totalItems);
        setPages({ ...data.pages, delta: 2 });
      })
      .catch((error) => console.log(error));

    getCategory(id)
      .then(({ data }) => {
        setCategory(data.data);
        setIsLoading(false);
      })
      .catch((error) => console.log(error));
  }, [id, page]);
  return (
    <>
      <div>
        {/*	List Product	*/}
        <div className="products">
          <h3>
            {category.name} (hiện có {totalItems} sản phẩm)
          </h3>
          <div className="product-list card-deck">
            {isLoading ? (
              <Loading />
            ) : (
              products.map((item, index) => {
                return <ProductItems key={index} item={item} />;
              })
            )}
          </div>
        </div>
        {/*	End List Product	*/}
        <div id="pagination">
          <ul className="pagination">
            {pages.hasPrevPage && (
              <li className="page-item">
                <Link
                  className="page-link"
                  to={buildUrlPagination(pathname, search, pages.page - 1)}
                >
                  Trang trước
                </Link>
              </li>
            )}
            {pagination(pages).map((item, index) => {
              return (
                <li
                  key={index}
                  className={
                    item == pages.page ? "page-item active" : "page-item"
                  }
                >
                  <Link
                    onClick={(e) => checkPageNumber(e, item)}
                    className="page-link"
                    to={buildUrlPagination(pathname, search, item)}
                  >
                    {item}
                  </Link>
                </li>
              );
            })}
            {pages.hasNextPage && (
              <li className="page-item">
                <Link
                  className="page-link"
                  to={buildUrlPagination(pathname, search, pages.page + 1)}
                >
                  Trang sau
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
      <PopupAv imgUrl="https://th.bing.com/th/id/R.6ec4fe08821fdfdf018084c9796d445a?rik=kR3B4Ezd8lAtQg&pid=ImgRaw&r=0"/>
    </>
  );
};

export default Category;
