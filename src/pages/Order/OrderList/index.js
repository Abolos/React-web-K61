import { useEffect, useState } from "react";
import { getOrderList, orderCancel } from "../../../services/Api";
import { formatDate } from "../../../shared/ultils";
import { formatPrice } from "../../../shared/ultils";
import { Link } from "react-router-dom";
const OrderList = () => {
  const [orderList, setOrderList] = useState([]);
  const [orderId, setOrderId] = useState(null)
  const clickOrderCancel = (id) => {
    orderCancel(id)
      .then(({data}) => {
        if(data.status==="success"){
          return setOrderId(id);
        }
      })
      .catch((error) => console.log(error));
  };
  useEffect(() => {
    getOrderList()
      .then(({ data }) => setOrderList(data.data))
      .catch((error) => console.log(error));
  }, [orderId]);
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
                <li className="page-item disabled">
                  <span className="page-link">Trang trước</span>
                </li>
                <li className="page-item">
                  <a className="page-link" href="#">
                    1
                  </a>
                </li>
                <li className="page-item active" aria-current="page">
                  <span className="page-link">2</span>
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
        </form>
      </div>
      {/*	End Cart	*/}
    </>
  );
};

export default OrderList;
