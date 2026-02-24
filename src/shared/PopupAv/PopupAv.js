import React, { useState, useEffect } from 'react';
import './PopupAv.css';

const PopupAv = (props) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  // Hiển thị popup sau 3 giây khi component mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  // Xử lý đóng popup
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsVisible(false);
      setIsClosing(false);
    }, 300); // Thời gian cho animation
  };

  // Ngăn chặn sự kiện lan truyền
  const handlePopupClick = (e) => {
    e.stopPropagation();
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Overlay */}
      <div 
        className={`popup-overlay ${isClosing ? 'fade-out' : ''}`}
        onClick={handleClose}
      />
      
      {/* Popup Content */}
      <div 
        className={`popup-container ${isClosing ? 'slide-out' : 'slide-in'}`}
        onClick={handlePopupClick}
      >
        {/* Nút đóng */}
        <button 
          className="close-button"
          onClick={handleClose}
          aria-label="Đóng quảng cáo"
        >
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        {/* Nội dung quảng cáo */}
        <div className="popup-content">
          <div className="ad-header">
            <h2 className="ad-title">Khuyến mãi đặc biệt! 🎉</h2>
            <p className="ad-subtitle">Giảm giá lên đến 50%</p>
          </div>
          
          <div className="ad-image-container">
            <img 
              src={props?.imgUrl} 
              alt="Khuyến mãi đặc biệt"
              className="ad-image"
            />
            <div className="ad-badge">GIẢM GIÁ</div>
          </div>

          <div className="ad-body">
            <h3 className="ad-offer">Mùa hè rực rỡ - Ưu đãi bất ngờ</h3>
            <p className="ad-description">
              Khám phá bộ sưu tập mới với mức giá cực kỳ hấp dẫn. 
              Áp dụng từ ngày 1/6 đến 30/6/2024.
            </p>
            
            <div className="ad-features">
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Miễn phí vận chuyển</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Bảo hành 2 năm</span>
              </div>
              <div className="feature">
                <span className="feature-icon">✓</span>
                <span>Đổi trả trong 30 ngày</span>
              </div>
            </div>

            <button className="cta-button">
              Mua ngay
            </button>
            
            <p className="ad-note">
              Ưu đãi có hạn, áp dụng cho 100 khách hàng đầu tiên
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default PopupAv;