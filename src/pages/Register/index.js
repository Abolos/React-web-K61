import { useState } from "react";
import { registerCustomer } from "../../services/Api";
import { data, Link } from "react-router-dom";
const Register = () => {
  const [inputRegister, setInputRegister] = useState({});
  const [txtAlert, setTxtAlert] = useState(false);
  const [sttError, setSttError] = useState(false);
  const ChangeInputRegister = (e) => {
    const { name, value } = e.target;
    return setInputRegister({ ...inputRegister, [name]: value });
  };
  const clickRegister = async () => {
    try {
      const resRegis = await registerCustomer(inputRegister);
      console.log(resRegis.data?.data);
      if (resRegis.data?.status == "success") {
        setTxtAlert("Đăng kí tài khoản thành công!");
        setSttError(true);
        return setInputRegister({});
      }
    } catch (error) {
      if ((error.response.data.message === "Email already exists")) {
        setSttError(false);
        return setTxtAlert("Email đã tồn tại!");
      }
      if ((error.response.data.message === "Phone already exists")) {
        setSttError(false);
        return setTxtAlert("Số điện thoại đã tồn tại!");
      }
      return console.log(error);
    }
  };
  return (
    <>
      {/*	Register Form	*/}
      <div id="customer">
        {txtAlert && (
          <div
            className={
              sttError
                ? "alert alert-success text-center"
                : "alert alert-danger text-center"
            }
          >
            {txtAlert}
          </div>
        )}
        <h3 className="text-center">Đăng ký</h3>
        <form method="post">
          <div className="row">
            <div id="customer-name" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Họ và tên (bắt buộc)"
                type="text"
                onChange={ChangeInputRegister}
                name="fullName"
                className="form-control"
                required
                value={inputRegister?.fullName || ""}
              />
            </div>
            <div id="customer-pass" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Mật khẩu (bắt buộc)"
                type="text"
                onChange={ChangeInputRegister}
                name="password"
                className="form-control"
                required
                value={inputRegister?.password || ""}
              />
            </div>
            <div id="customer-mail" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Email (bắt buộc)"
                type="text"
                name="email"
                onChange={ChangeInputRegister}
                value={inputRegister?.email || ""}
                className="form-control"
                required
              />
            </div>
            <div id="customer-phone" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Số điện thoại (bắt buộc)"
                type="text"
                name="phone"
                onChange={ChangeInputRegister}
                value={inputRegister?.phone || ""}
                className="form-control"
                required
              />
            </div>
            <div id="customer-add" className="col-lg-12 col-md-12 col-sm-12">
              <input
                placeholder="Địa chỉ nhà riêng hoặc cơ quan (bắt buộc)"
                type="text"
                name="address"
                className="form-control"
                onChange={ChangeInputRegister}
                required
                value={inputRegister?.address || ""}
              />
            </div>
          </div>
        </form>
        <div className="row">
          <div className="by-now col-lg-6 col-md-6 col-sm-12">
            <Link onClick={clickRegister} to="#">
              <b>Đăng ký ngay</b>
            </Link>
          </div>
          <div className="by-now col-lg-6 col-md-6 col-sm-12">
            <Link to="/">
              <b>Quay về trang chủ</b>
            </Link>
          </div>
        </div>
      </div>
      {/*	End Register Form	*/}
    </>
  );
};

export default Register;
