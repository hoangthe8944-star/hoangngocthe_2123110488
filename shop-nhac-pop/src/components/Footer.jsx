// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom'; // Dùng Link để điều hướng tốt hơn trong React

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-main">
          {/* Cột 1: Giới thiệu */}
          <div className="footer-column about-column">
            <h4 className="footer-title">POPShop</h4>
            <p>
              Thiên đường dành cho những người yêu âm nhạc. Khám phá hàng ngàn album
              từ Pop, Rock đến K-Pop với chất lượng tốt nhất.
            </p>
          </div>

          {/* Cột 2: Liên kết nhanh */}
          <div className="footer-column links-column">
            <h4 className="footer-title">Khám Phá</h4>
            <ul>
              <li><Link to="/products">Tất cả sản phẩm</Link></li>
              <li><Link to="/new-releases">Mới phát hành</Link></li>
              <li><Link to="/bestsellers">Bán chạy nhất</Link></li>
              <li><Link to="/deals">Khuyến mãi</Link></li>
            </ul>
          </div>

          {/* Cột 3: Hỗ trợ */}
          <div className="footer-column links-column">
            <h4 className="footer-title">Hỗ Trợ</h4>
            <ul>
              <li><Link to="/faq">Câu hỏi thường gặp</Link></li>
              <li><Link to="/shipping">Chính sách giao hàng</Link></li>
              <li><Link to="/returns">Chính sách đổi trả</Link></li>
              <li><Link to="/contact">Liên hệ</Link></li>
            </ul>
          </div>

          {/* Cột 4: Kết nối */}
          <div className="footer-column connect-column">
            <h4 className="footer-title">Kết Nối Với Chúng Tôi</h4>
            <p>Đừng bỏ lỡ các album mới và những ưu đãi độc quyền!</p>
            <form className="newsletter-form">
              <input type="email" placeholder="Nhập email của bạn" />
              <button type="submit">Đăng ký</button>
            </form>
            <div className="social-icons">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">FB</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">IG</a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">TW</a>
              <a href="https://spotify.com" target="_blank" rel="noopener noreferrer" aria-label="Spotify">SP</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} POPShop. Đã đăng ký bản quyền.</p>
          <div className="legal-links">
            <Link to="/terms-of-service">Điều khoản dịch vụ</Link>
            <span>|</span>
            <Link to="/privacy-policy">Chính sách bảo mật</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;