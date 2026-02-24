import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, updateInforCustormer } from "../../services/Api";

const Profile = () => {
  const [profile, setProfile] = useState({});
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const resProfile = await getProfile();
        
        if (resProfile?.data?.status === "success" && resProfile.data.data) {
          const userData = resProfile.data.data;
          setProfile(userData);
          setFormData({
            fullName: userData.fullName || "",
            phone: userData.phone || "",
            address: userData.address || "",
          });
        } else {
          setErrorMessage("Không thể tải thông tin người dùng");
        }
      } catch (error) {
        console.error("Get profile failed:", error);
        const message = error?.response?.data?.message || "Không thể tải thông tin người dùng";
        setErrorMessage(message);
      }
    };

    fetchProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Clear messages when user starts typing
    if (successMessage || errorMessage) {
      setSuccessMessage("");
      setErrorMessage("");
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.fullName.trim()) {
      setErrorMessage("Vui lòng nhập họ và tên");
      return;
    }
    
    if (!formData.phone.trim()) {
      setErrorMessage("Vui lòng nhập số điện thoại");
      return;
    }
    
    // Simple phone validation
    const phoneRegex = /^[0-9]{10,11}$/;
    if (!phoneRegex.test(formData.phone)) {
      setErrorMessage("Số điện thoại không hợp lệ (10-11 số)");
      return;
    }
    
    if (!formData.address.trim()) {
      setErrorMessage("Vui lòng nhập địa chỉ");
      return;
    }

    setLoading(true);
    setErrorMessage("");
    setSuccessMessage("");

    try {
      // Send only allowed fields
      const updateData = {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
      };

      const response = await updateInforCustormer(updateData);
      
      if (response?.data?.status === "success") {
        // Update local state with new data
        setProfile(prev => ({
          ...prev,
          ...updateData
        }));
        
        setSuccessMessage("Cập nhật thông tin thành công!");
        
        // Auto hide success message after 3 seconds
        setTimeout(() => {
          setSuccessMessage("");
        }, 3000);
      } else {
        const message = response?.data?.message || "Cập nhật thất bại";
        setErrorMessage(message);
      }
    } catch (error) {
      console.error("Update profile error:", error);
      
      // Handle specific errors
      if (error?.response?.data?.message?.includes("Số điện thoại đã tồn tại") || 
          error?.response?.data?.message?.includes("Phone already exists")) {
        setErrorMessage("Số điện thoại đã được sử dụng bởi tài khoản khác!");
      } else if (error?.response?.status === 401) {
        setErrorMessage("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại!");
        setTimeout(() => navigate("/login"), 2000);
      } else if (error?.response?.status === 400) {
        setErrorMessage(error.response.data.message || "Dữ liệu không hợp lệ");
      } else if (error?.message?.includes("Network Error")) {
        setErrorMessage("Lỗi kết nối mạng. Vui lòng thử lại!");
      } else {
        setErrorMessage(error?.response?.data?.message || "Đã xảy ra lỗi khi cập nhật");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleBackToHome = () => {
    navigate("/");
  };

  return (
    <>
      {/* Register Form */}
      <div id="customer">
        {/* Error Message */}
        {errorMessage && (
          <div className="alert alert-danger text-center" role="alert">
            {errorMessage}
          </div>
        )}
        
        {/* Success Message */}
        {successMessage && (
          <div className="alert alert-success text-center" role="alert">
            {successMessage}
          </div>
        )}
        
        <h3 className="text-center">Thông tin tài khoản</h3>
        <form onSubmit={handleUpdateProfile}>
          <div className="row">
            <div id="customer-name" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Họ và tên (bắt buộc)"
                type="text"
                name="fullName"
                className="form-control"
                value={formData.fullName}
                onChange={handleInputChange}
                disabled={loading}
                required
              />
            </div>
            <div id="customer-pass" className="col-lg-6 col-md-6 col-sm-12">
              <input
                disabled
                placeholder="Mật khẩu (bắt buộc)"
                type="password"
                name="password"
                value="******"
                className="form-control"
                required
              />
              <small className="text-muted">Vui lòng vào trang đổi mật khẩu để thay đổi</small>
            </div>
            <div id="customer-mail" className="col-lg-6 col-md-6 col-sm-12">
              <input
                disabled
                placeholder="Email (bắt buộc)"
                type="text"
                name="email"
                value={profile?.email || ""}
                className="form-control"
                required
              />
              <small className="text-muted">Email không thể thay đổi</small>
            </div>
            <div id="customer-phone" className="col-lg-6 col-md-6 col-sm-12">
              <input
                placeholder="Số điện thoại (bắt buộc)"
                type="text"
                name="phone"
                className="form-control"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={loading}
                required
              />
            </div>
            <div id="customer-add" className="col-lg-12 col-md-12 col-sm-12">
              <input
                placeholder="Địa chỉ nhà riêng hoặc cơ quan (bắt buộc)"
                type="text"
                name="address"
                className="form-control"
                value={formData.address}
                onChange={handleInputChange}
                disabled={loading}
                required
              />
            </div>
          </div>
          
          <div className="row mt-4">
            <div className="by-now col-lg-6 col-md-6 col-sm-12">
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    Đang xử lý...
                  </>
                ) : (
                  <b>Cập nhật ngay</b>
                )}
              </button>
            </div>
            <div className="by-now col-lg-6 col-md-6 col-sm-12">
              <button
                type="button"
                className="btn btn-secondary w-100"
                onClick={handleBackToHome}
                disabled={loading}
              >
                <b>Quay về trang chủ</b>
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* End Register Form */}
    </>
  );
};

export default Profile;