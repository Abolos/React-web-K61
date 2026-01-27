import React, { useEffect, useState } from "react";
import {
  updateCart,
  deleteItemCart,
  deleteCart,
} from "../../redux-setup/reducers/cart";
import { useSelector } from "react-redux";
import { getImageProduct, formatPrice } from "./../../shared/ultils/index";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { CreateOrder } from "../../services/Api";
const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const items = useSelector(({ cart }) => cart.items);
  const auth = useSelector((store) => store.auth);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });
  const newItem = items.map((item) => ({
    prd_id: item.prd_id,
    qty: item.qty,
  }));

  const totalPrice = items.reduce(
    (total, item) => total + item.qty * item.price,
    0
  );
  const handleChangeFormData = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {
    if (auth.auth.isAuthenticated) {
      const customer = auth.customer.current;
      setFormData({
        fullName: customer.fullName,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
      });
    }
  }, []);

  const handleSubmitOrder = async () => {
    try {
      const res = await CreateOrder({
        ...formData,
        items: newItem,
        totalPrice,
      });

      if (res.data.status == "success") {
        dispatch(deleteCart());
        return navigate("/success");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const ChangeQty = (e, prd_id) => {
    if (Number(e.target.value) <= 0) {
      const isConfirm = window.confirm(
        "Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?"
      );
      return isConfirm ? dispatch(deleteItemCart({ prd_id })) : false;
    }

    return dispatch(updateCart({ prd_id, qty: Number(e.target.value) }));
  };

  const ClickDeleteItemCart = (prd_id) => {
    const isConfirm = window.confirm(
      "Bạn có chắc muốn xóa sản phẩm này khỏi giỏ hàng?"
    );
    return isConfirm ? dispatch(deleteItemCart({ prd_id })) : false;
  };
  return (
    <>
      <div>
        {/*	Cart	*/}
        <div id="my-cart">
          <div className="row">
            <div className="cart-nav-item col-lg-7 col-md-7 col-sm-12">
              Thông tin sản phẩm
            </div>
            <div className="cart-nav-item col-lg-2 col-md-2 col-sm-12">
              Tùy chọn
            </div>
            <div className="cart-nav-item col-lg-3 col-md-3 col-sm-12">Giá</div>
          </div>
          <form method="post">
            {items.map((item, index) => {
              return (
                <div key={index} className="cart-item row">
                  <div className="cart-thumb col-lg-7 col-md-7 col-sm-12">
                    <img src={getImageProduct(item.image)} />
                    <h4>{item.name}</h4>
                  </div>
                  <div className="cart-quantity col-lg-2 col-md-2 col-sm-12">
                    <input
                      type="number"
                      id="quantity"
                      onChange={(e) => ChangeQty(e, item.prd_id)}
                      className="form-control form-blue quantity"
                      value={item.qty}
                    />
                  </div>
                  <div className="cart-price col-lg-3 col-md-3 col-sm-12">
                    <b>{formatPrice(item.price * item.qty)}</b>
                    <Link
                      onClick={() => ClickDeleteItemCart(item.prd_id)}
                      to="#"
                    >
                      Xóa
                    </Link>
                  </div>
                </div>
              );
            })}
            <div className="row">
              <div className="cart-thumb col-lg-7 col-md-7 col-sm-12" />
              <div className="cart-total col-lg-2 col-md-2 col-sm-12">
                <b>Tổng cộng:</b>
              </div>
              <div className="cart-price col-lg-3 col-md-3 col-sm-12">
                <b>{formatPrice(totalPrice)}</b>
              </div>
            </div>
          </form>
        </div>
        {/*	End Cart	*/}
        {/*	Customer Info	*/}
        <div id="customer">
          <form method="post">
            <div className="row">
              {!auth?.auth?.isAuthenticated && (
                <>
                  <div
                    id="customer-name"
                    className="col-lg-4 col-md-4 col-sm-12"
                  >
                    <input
                      placeholder="Họ và tên (bắt buộc)"
                      type="text"
                      name="fullName"
                      onChange={(e) => handleChangeFormData(e)}
                      className="form-control"
                      required
                    />
                  </div>
                  <div
                    id="customer-phone"
                    className="col-lg-4 col-md-4 col-sm-12"
                  >
                    <input
                      placeholder="Số điện thoại (bắt buộc)"
                      type="text"
                      name="phone"
                      onChange={(e) => handleChangeFormData(e)}
                      className="form-control"
                      required
                    />
                  </div>
                  <div
                    id="customer-mail"
                    className="col-lg-4 col-md-4 col-sm-12"
                  >
                    <input
                      placeholder="Email (bắt buộc)"
                      type="text"
                      name="email"
                      onChange={(e) => handleChangeFormData(e)}
                      className="form-control"
                      required
                    />
                  </div>
                  <div
                    id="customer-add"
                    className="col-lg-12 col-md-12 col-sm-12"
                  >
                    <input
                      placeholder="Địa chỉ nhà riêng hoặc cơ quan (bắt buộc)"
                      type="text"
                      name="address"
                      onChange={(e) => handleChangeFormData(e)}
                      className="form-control"
                      required
                    />
                  </div>
                </>
              )}
            </div>
          </form>
          <div className="row">
            <div
              onClick={handleSubmitOrder}
              className="by-now col-lg-6 col-md-6 col-sm-12"
            >
              <Link to="">
                <b>Mua ngay</b>
                <span>Giao hàng tận nơi siêu tốc</span>
              </Link>
            </div>
            <div className="by-now col-lg-6 col-md-6 col-sm-12">
              {auth?.auth?.isAuthenticated ? (
                <Link to="/">
                  <b>Trang chủ</b>
                  <span>Quay trở về trang chủ</span>
                </Link>
              ) : (
                <Link to="/login">
                  <b>Đăng nhập</b>
                  <span>Thành viên mua hàng sẽ được giảm 5%</span>
                </Link>
              )}
            </div>
          </div>
        </div>
        {/*	End Customer Info	*/}
      </div>
    </>
  );
};

export default Cart;
