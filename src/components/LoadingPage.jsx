import { useEffect, useState, useRef } from 'react';
import { LOADING_MESSAGES } from '../data/quizData';

export default function LoadingPage({ onDone }) {
  const [msgIdx, setMsgIdx] = useState(0);
  const doneRef = useRef(false);

  useEffect(() => {
    // Wait for a few seconds before showing result
    const timer = setTimeout(() => {
      if (!doneRef.current) {
        doneRef.current = true;
        onDone();
      }
    }, 3500);

    // Cycle messages
    const msgInterval = setInterval(() => {
      setMsgIdx((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1500);

    return () => {
      clearTimeout(timer);
      clearInterval(msgInterval);
    };
  }, [onDone]);

  return (
    <div className="loading-page">
      <div className="loading-deer">🦌</div>
      <h2 className="loading-title doodle-text" style={{ fontSize: '2rem', margin: '20px 0' }}>
        กำลังประมวลผล...
      </h2>
      <div className="doodle-box" style={{ background: 'var(--bg-card)', padding: '15px 30px', borderRadius: '30px' }}>
        <p className="loading-message" style={{ fontWeight: '600' }}>
          {LOADING_MESSAGES[msgIdx]}
        </p>
      </div>
    </div>
  );
}
