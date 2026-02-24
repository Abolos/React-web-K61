import { useEffect, useState } from "react";
import { getOrderList, orderCancel } from "../../../services/Api";
import { formatDate } from "../../../shared/ultils";
import { formatPrice } from "../../../shared/ultils";
import { buildUrlPagination } from "../../../shared/ultils";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import pagination from "../../../shared/ultils/pagination";
const OrderList = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [orderList, setOrderList] = useState([]);
  const [orderId, setOrderId] = useState(null);
  const [pages, setPages] = useState({});
  const [totalItems, setTotalItems] = useState(0);
  const { pathname, search } = location;
  const page = searchParams.get("page") || 1;
  const checkPageNumber = (e, item) => {
    if (item === "...") {
      return e.preventDefault();
    }
    return;
  };
  const clickOrderCancel = (id) => {
    orderCancel(id)
      .then(({ data }) => {
        if (data.status === "success") {
          return setOrderId(id);
        }
      })
      .catch((error) => console.log(error));
  };
  useEffect(() => {
    getOrderList({
      params: {
        limit: 3,
        page,
      },
    })
      .then(({ data }) => {
        setOrderList(data.data);
        setTotalItems(data.pages.totalItems);
        setPages({ ...data.pages, delta: 2 });
      })
      .catch((error) => console.log(error));
  }, [orderId, page]);
  return (
    <>
      {/*	Cart	*/}
      <div id="my-cart">
        <div className="row">
          <div className="cart-nav-item col-lg-7 col-md-7 col-sm-12">
            Đơn hàng của bạn
          </div>
          <div className="cart-nav-item col-lg-5 col-md-5 col-sm-12">
            Tổng tiền
          </div>
        </div>
        <form method="post">
          {orderList?.map((item, index) => {
            return (
              <div
                className={`cart-item row ${item.status === "delivered" ? "alert-success" : ""} ${item.status === "canceled" ? "alert-danger" : ""}`}
              >
                <div className="cart-thumb col-lg-7 col-md-7 col-sm-12">
                  <h4>
                    Đơn hàng đã mua vào ngày:{" "}
                    <span className="text-secondary">
                      {formatDate(item.createAt)}
                    </span>
                  </h4>
                  <p>Mã Đơn (MĐ): {item._id}</p>
                </div>
                <div className="cart-price col-lg-2 col-md-2 col-sm-12">
                  <b>{formatPrice(item.totalPrice)}</b>
                </div>
                <div className="cart-quantity col-lg-3 col-md-3 col-sm-12">
                  <Link
                    to={`/order-detail/${item._id}`}
                    type="button"
                    className="btn btn-outline-dark mb-1"
                  >
                    Chi tiết đơn hàng
                  </Link>
                  {item?.status === "delivered" && (
                    <button type="button" className="btn btn-success mb-1">
                      Đơn đã giao
                    </button>
                  )}

                  {item.status === "canceled" ? (
                    <button type="button" className="btn btn-danger mb-1">
                      Đơn đã huỷ
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => clickOrderCancel(item._id)}
                        type="button"
                        className="btn btn-outline-danger mb-1"
                      >
                        Huỷ đơn
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline-success mb-1"
                      >
                        Đơn đang giao
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}

          <div className="row">
            <div className="cart-thumb col-lg-7 col-md-7 col-sm-12">
              <button
                id="update-cart"
                className="btn btn-success"
                type="submit"
                name="sbm"
              >
                Quay về trang chủ
              </button>
            </div>
            <div className="col-lg-5 col-md-5 col-sm-12">
              <ul className="pagination mt-4">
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
        </form>
      </div>
      {/*	End Cart	*/}
    </>
  );
};

export default OrderList;
