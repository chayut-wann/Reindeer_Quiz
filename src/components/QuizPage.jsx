import { QUESTIONS } from '../data/quizData';

export default function QuizPage({ currentQ, onAnswer, onBack }) {
  const question = QUESTIONS[currentQ];
  const total = QUESTIONS.length;

  return (
    <div className="quiz-page">
      {/* Header */}
      <div className="quiz-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <button id="quiz-back-btn" className="quiz-back-btn doodle-btn" onClick={onBack}>
            ← กลับ
          </button>
          <div className="quiz-counter doodle-text">
            ข้อ {currentQ + 1} / {total}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar-container" role="progressbar" aria-valuenow={currentQ + 1} aria-valuemax={total}>
          <div className="progress-bar-fill" style={{ width: `${((currentQ + 1) / total) * 100}%`, height: '100%' }} />
        </div>
      </div>

      {/* Question Card */}
      <div className="question-card doodle-box">
        <div className="question-number-badge">
          🦌 คำถามที่ {currentQ + 1}
        </div>

        <h2 className="question-text doodle-text" style={{ fontSize: '1.5rem', marginBottom: '30px' }}>
          {question.text}
        </h2>

        <div className="options-grid">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              id={`option-${currentQ}-${idx}`}
              className="option-button"
              onClick={() => onAnswer(option.scores)}
            >
              <span className="option-emoji">{option.emoji}</span>
              <span className="option-text">{option.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
