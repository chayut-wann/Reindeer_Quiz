import AdBanner from './AdBanner';

export default function Footer() {
  // Mock visitor count
  const visitorCount = (123456).toLocaleString();

  return (
    <footer className="footer doodle-box">
      <div className="footer-content">
        <div className="visitor-card doodle-box">
          <span className="visitor-icon">👀</span>
          <div className="visitor-info">
            <span className="visitor-label">ยอดผู้เข้าชม</span>
            <span className="visitor-number">{visitorCount}</span>
            <span className="visitor-unit">คน</span>
          </div>
        </div>
        
        <div className="footer-links">
          <a href="#" className="footer-link">นโยบายความเป็นส่วนตัว</a>
          <a href="#" className="footer-link">ติดต่อเรา</a>
          <a href="#" className="footer-link">เกี่ยวกับเรา</a>
        </div>
        
        <AdBanner size="horizontal" />
        
        <div className="footer-copyright">
          © 2024 chayut.wann Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
