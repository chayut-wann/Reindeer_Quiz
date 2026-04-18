import { useRef, useState, useEffect } from 'react';
import { REINDEER_TYPES } from '../data/quizData';

export default function ResultPage({ result, onRetry }) {
  const reindeer = REINDEER_TYPES[result];
  const cardRef = useRef(null);
  const [toastMsg, setToastMsg] = useState('');
  const [showToast, setShowToast] = useState(false);
  const toastTimer = useRef(null);
  const compatibleDeer = REINDEER_TYPES[reindeer.compatibleId];

  const showToastMsg = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setShowToast(false), 3000);
  };

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const handleDownload = async () => {
    try {
      showToastMsg('⏳ กำลังสร้างรูปภาพ...');
      const { default: html2canvas } = await import('html2canvas');
      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: document.body.getAttribute('data-theme') === 'dark' ? '#2a2438' : '#fffcf2',
        logging: false,
      });
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `reindeer-quiz-${reindeer.id.toLowerCase()}.png`;
      a.click();
      showToastMsg('✅ ดาวน์โหลดสำเร็จแล้ว!');
    } catch (err) {
      console.error(err);
      showToastMsg('❌ เกิดข้อผิดพลาด ลองใหม่อีกครั้ง');
    }
  };

  const shareText = `🦌 ฉันคือ "${reindeer.name}" ${reindeer.emoji}\n${reindeer.subtitle}\n\n${reindeer.description.slice(0, 80)}...\n\nมาทำควิซด้วยกัน! #CuteQuiz`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareText).then(() => {
      showToastMsg('📋 คัดลอกข้อความแล้ว!');
    }).catch(() => {
      showToastMsg('❌ ไม่สามารถคัดลอกได้');
    });
  };

  const handleTwitter = () => {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  const handleFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}&quote=${encodeURIComponent(shareText)}`;
    window.open(url, '_blank');
  };

  if (!reindeer) return null;

  return (
    <div className="result-page">
      <div style={{ textAlign: 'center', marginBottom: '20px' }}>
        <h2 className="doodle-text" style={{ color: 'var(--doodle-pink)' }}>🎉 ผลลัพธ์ของคุณมาแล้ว!</h2>
      </div>

      {/* Main Card */}
      <div className="result-card doodle-box" ref={cardRef} style={{ maxWidth: '600px', width: '100%' }}>
        
        <div style={{ padding: '40px 20px', textAlign: 'center', background: 'var(--doodle-yellow)' }}>
          <div className="result-type-badge doodle-box">
            {reindeer.emoji} {reindeer.subtitle}
          </div>
          <h1 className="result-reindeer-name">{reindeer.name}</h1>
          <div className="result-image-wrap">
            <img src={reindeer.image} alt={reindeer.name} crossOrigin="anonymous" />
          </div>
        </div>

        <div className="result-card-body">
          <p style={{ fontSize: '1.05rem', marginBottom: '20px', fontWeight: '500' }}>
            {reindeer.description}
          </p>

          <div style={{ display: 'grid', gap: '15px', gridTemplateColumns: '1fr 1fr' }}>
            <div className="trait-card doodle-box" style={{ background: 'var(--doodle-blue)' }}>
              <div style={{ fontWeight: '800', marginBottom: '8px' }}>💪 จุดเด่น</div>
              <div style={{ fontSize: '0.9rem' }}>{reindeer.strengths}</div>
            </div>
            <div className="trait-card doodle-box" style={{ background: 'var(--doodle-pink)' }}>
              <div style={{ fontWeight: '800', marginBottom: '8px' }}>💭 ระวังน้า</div>
              <div style={{ fontSize: '0.9rem' }}>{reindeer.weaknesses}</div>
            </div>
          </div>

          <div className="compatible-section doodle-box">
            <div style={{ fontSize: '2rem' }}>💖</div>
            <div>
              <span>แก็งค์ที่เข้ากันได้ดีสุด:</span>
              <br />
              <strong className="doodle-text" style={{ fontSize: '1.1rem' }}>{reindeer.compatible}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Share Section */}
      <div style={{ width: '100%', maxWidth: '600px', marginTop: '30px', textAlign: 'center' }}>
        <h3 className="doodle-text" style={{ marginBottom: '15px' }}>📤 แชร์ให้โลกรู้!</h3>
        <div className="share-buttons">
          <button className="doodle-btn doodle-btn-primary" onClick={handleDownload}>
            📥 เซฟรูป
          </button>
          <button className="doodle-btn" onClick={handleCopyLink}>
            📋 ก๊อปปี้
          </button>
          <button className="doodle-btn" style={{ background: '#1da1f2', color: 'white' }} onClick={handleTwitter}>
            🐦 X
          </button>
          <button className="doodle-btn" style={{ background: '#4267b2', color: 'white' }} onClick={handleFacebook}>
            👤 FB
          </button>
        </div>

        <button className="doodle-btn" style={{ marginTop: '30px' }} onClick={onRetry}>
          🔄 เล่นใหม่อีกรอบ
        </button>
      </div>

      {/* Toast */}
      {showToast && (
        <div style={{
          position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)',
          background: 'var(--text-primary)', color: 'var(--bg-main)', padding: '10px 20px',
          borderRadius: '30px', fontWeight: 'bold', zIndex: 1000,
          boxShadow: '4px 4px 0px var(--shadow-color)',
          border: '2px solid var(--stroke-color)'
        }}>
          {toastMsg}
        </div>
      )}
    </div>
  );
}
