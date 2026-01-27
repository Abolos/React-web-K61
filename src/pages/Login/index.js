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
      if (resLogin?.data?.status == "success") {
        dispatch(loginSuccess(resLogin.data));
        return navigate("/");
      }
    } catch (error) {
      if (error?.response?.data?.message === "Invalid email") {
        return setTxtAlert("Email không đúng!");
      }
      if (error.response.data.message === "Invalid password") {
        return setTxtAlert("Password không đúng!");
      }
      return console.log(error);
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
