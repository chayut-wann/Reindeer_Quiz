export default function LandingPage({ onStart }) {
  return (
    <div className="landing-page">
      {/* Badge */}
      <div className="hero-badge">
        🎄 Christmas Personality Quiz 2024
      </div>

      {/* Hero Image */}
      <div className="hero-image-container" style={{ margin: '20px 0' }}>
        <img
          src="/img/Reindeer_1.png"
          alt="Reindeer"
          className="hero-reindeer"
        />
      </div>

      {/* Title */}
      <h1 className="hero-title doodle-text">
        คุณคือ<span className="red-text">เรนเดียร์</span>
        <br />
        <span className="highlight">สายไหน</span>
        <br />
        ในคืนคริสต์มาส?
      </h1>

      {/* Description */}
      <p className="hero-description">
        ✨ ค้นหาบุคลิกภาพกวางเรนเดียร์ที่ซ่อนอยู่ในตัวคุณ!
        ตอบคำถาม 10 ข้อ เพื่อค้นพบว่าคุณเป็นกวางสายไหนใน 8 ประเภท
        พร้อมบันทึกและแชร์ผลให้เพื่อนๆ ทายด้วย 🦌
      </p>

      {/* Start Button */}
      <button id="start-quiz-btn" className="start-button doodle-btn doodle-btn-primary" onClick={onStart}>
        🦌 เริ่มทำแบบทดสอบ →
      </button>

      {/* Stats */}
      <div className="hero-stats">
        <div className="stat-item">
          <div className="stat-number doodle-text" style={{ fontSize: '1.8rem' }}>8</div>
          <div className="stat-label">ประเภท</div>
        </div>
        <div className="stat-divider" style={{ borderLeft: '2px dashed var(--stroke-color)', margin: '0 10px' }} />
        <div className="stat-item">
          <div className="stat-number doodle-text" style={{ fontSize: '1.8rem' }}>10</div>
          <div className="stat-label">คำถาม</div>
        </div>
        <div className="stat-divider" style={{ borderLeft: '2px dashed var(--stroke-color)', margin: '0 10px' }} />
        <div className="stat-item">
          <div className="stat-number doodle-text" style={{ fontSize: '1.8rem' }}>2m</div>
          <div className="stat-label">เวลา</div>
        </div>
      </div>
    </div>
  );
}
