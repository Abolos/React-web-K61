import { useEffect, useState } from "react";
import { getProfile } from "../../services/Api";
const Profile = () => {
  const [profile, setProfile] = useState({});
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const resProfile = await getProfile();

        if (resProfile?.data?.status === "success") {
          setProfile(resProfile.data.data);
        }
      } catch (error) {
        console.error("Get profile failed:", error);
      }
    };

    fetchProfile();
  }, []);
  return (
    <>
      {/*	Register Form	*/}
      <div id="customer">
        <div className="alert alert-danger text-center">
          Số điện thoại đã tồn tại!
        </div>
        <div className="alert alert-success text-center">
          Cập nhật thông tin thành công!
        </div>
        <h3 className="text-center">Thông tin tài khoản</h3>
        <form method="post">
          <div className="row">
            <div id="customer-name" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Họ và tên (bắt buộc)"
                type="text"
                name="fullName"
                className="form-control"
                value={profile?.fullName}
                required=""
              />
            </div>
            <div id="customer-pass" className="col-lg-6 col-md-6 col-sm-12">
              <input
                disabled=""
                placeholder="Mật khẩu (bắt buộc)"
                type="password"
                name="password"
                value={"*****"}
                className="form-control"
                required=""
              />
            </div>
            <div id="customer-mail" className="col-lg-6 col-md-6 col-sm-12">
              <input
                disabled=""
                placeholder="Email (bắt buộc)"
                type="text"
                name="email"
                value={profile?.email}
                className="form-control"
                required=""
              />
            </div>
            <div id="customer-phone" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Số điện thoại (bắt buộc)"
                type="text"
                name="phone"
                className="form-control"
                value={profile?.phone}
                required=""
              />
            </div>
            <div id="customer-add" className="col-lg-12 col-md-12 col-sm-12">
              <input
                placeholder="Địa chỉ nhà riêng hoặc cơ quan (bắt buộc)"
                type="text"
                name="address"
                className="form-control"
                defaultValue="Đống Đa, Hà Nội"
                value={profile?.address}
                required=""
              />
            </div>
          </div>
        </form>
        <div className="row">
          <div className="by-now col-lg-6 col-md-6 col-sm-12">
            <a href="#">
              <b>Cập nhật ngay</b>
            </a>
          </div>
          <div className="by-now col-lg-6 col-md-6 col-sm-12">
            <a href="#">
              <b>Quay về trang chủ</b>
            </a>
          </div>
        </div>
      </div>
      {/*	End Register Form	*/}
    </>
  );
};

export default Profile;
