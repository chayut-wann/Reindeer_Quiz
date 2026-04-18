export default function HomePage({ onSelectQuiz }) {
  const quizzes = [
    {
      id: 'reindeer',
      title: 'คุณคือเรนเดียร์สายไหน?',
      description: 'ค้นหาบุคลิกภาพของคุณในคืนคริสต์มาส! ทายซิว่าคุณจะเป็นรูดอล์ฟนำทีม หรือกวางสายชิลล์?',
      emoji: '🦌',
      color: 'var(--doodle-pink)'
    },
    {
      id: 'soon1',
      title: 'ควิซใหม่กำลังมา...',
      description: 'รอก่อนนะ! ความสนุกรอบหน้ากำลังเตรียมตัวรับความป่วนรับปีใหม่ 🎉',
      emoji: '⏳',
      color: 'var(--doodle-blue)',
      locked: true
    },
    {
      id: 'soon2',
      title: 'ควิซสัตว์เลี้ยงของคุณ',
      description: 'คุณเป็นน้องหมาหรือน้องแมวแบบไหนนะ? Coming soon...',
      emoji: '🐶',
      color: 'var(--doodle-yellow)',
      locked: true
    }
  ];

  return (
    <div className="home-page">
      <div className="home-header">
        <h1 className="home-title doodle-text">
          ยินดีต้อนรับสู่ <span className="highlight-text">Cute Quiz!</span>
        </h1>
        <p className="home-subtitle">เลือกแบบทดสอบที่คุณชอบ แล้วมาสนุกกันเลย!</p>
      </div>

      <div className="quiz-grid">
        {quizzes.map((quiz) => (
          <div 
            key={quiz.id} 
            className={`quiz-card doodle-box ${quiz.locked ? 'locked' : ''}`}
            style={{ '--card-bg': quiz.locked ? 'var(--doodle-gray)' : quiz.color }}
            onClick={() => !quiz.locked && onSelectQuiz(quiz.id)}
          >
            <div className="quiz-card-emoji">{quiz.emoji}</div>
            <h3 className="quiz-card-title">{quiz.title}</h3>
            <p className="quiz-card-desc">{quiz.description}</p>
            {quiz.locked ? (
              <span className="quiz-badge badge-locked">🔒 รอแป๊บนะ</span>
            ) : (
              <span className="quiz-badge badge-play">🎯 เล่นเลย!</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
