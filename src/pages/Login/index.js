import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginCustomer } from "../../services/Api";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux-setup/reducers/auth";
const Login = () => {
  const navigate = useNavigate();
  const [inputLogin, setInputLogin] = useState({});
  const [txtAlert, setTxtAlert] = useState(false);
  const dispatch = useDispatch();
  const changeInputLogin = (e) => {
    const { name, value } = e.target;
    return setInputLogin({ ...inputLogin, [name]: value });
  };
  const clickLogin = async () => {
    try {
      const resLogin = await loginCustomer(inputLogin);

      // Kiểm tra response tồn tại
      if (resLogin?.data?.status === "success") {
        dispatch(loginSuccess(resLogin.data));
        return navigate("/");
      } else {
        // Xử lý khi status không phải success
        const errorMessage = resLogin?.data?.message || "Đăng nhập thất bại";
        setTxtAlert(errorMessage);
      }
    } catch (error) {
      // Xử lý lỗi an toàn với optional chaining
      console.error("Login error:", error);

      // Kiểm tra từng cấp một cách an toàn
      const errorMessage = error?.response?.data?.message;

      if (errorMessage === "Invalid email") {
        setTxtAlert("Email không đúng!");
      } else if (errorMessage === "Invalid password") {
        setTxtAlert("Mật khẩu không đúng!");
      } else if (error?.response?.status === 401) {
        setTxtAlert("Email hoặc mật khẩu không đúng!");
      } else if (error?.response?.status === 500) {
        setTxtAlert("Lỗi server. Vui lòng thử lại sau!");
      } else if (error?.request) {
        // Request được gửi nhưng không nhận được response
        setTxtAlert("Không thể kết nối đến server. Vui lòng kiểm tra mạng!");
      } else if (error?.message?.includes("timeout")) {
        setTxtAlert("Kết nối quá thời gian. Vui lòng thử lại!");
      } else if (error?.message) {
        setTxtAlert("Đã có lỗi xảy ra: " + error.message);
      } else {
        setTxtAlert("Đã có lỗi xảy ra. Vui lòng thử lại!");
      }
    }
  };
  return (
    <>
      {/*	Login Form	*/}
      <div id="customer">
        {txtAlert && (
          <div className="alert alert-danger text-center">{txtAlert}</div>
        )}
        <h3 className="text-center">Đăng nhập</h3>
        <form method="post">
          <div className="row">
            <div id="customer-mail" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Email (bắt buộc)"
                type="text"
                name="email"
                className="form-control"
                onChange={changeInputLogin}
                required
                value={inputLogin?.email || ""}
              />
            </div>
            <div id="customer-pass" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Mật khẩu (bắt buộc)"
                type="text"
                name="password"
                className="form-control"
                onChange={changeInputLogin}
                required
                value={inputLogin?.password || ""}
              />
            </div>
          </div>
        </form>
        <div className="row">
          <div className="by-now col-lg-6 col-md-6 col-sm-12">
            <Link onClick={clickLogin} to="#">
              <b>Đăng nhập ngay</b>
            </Link>
          </div>
          <div className="by-now col-lg-6 col-md-6 col-sm-12">
            <Link to="/">
              <b>Quay về trang chủ</b>
            </Link>
          </div>
        </div>
      </div>
      {/*	End Login Form	*/}
    </>
  );
};

export default Login;
