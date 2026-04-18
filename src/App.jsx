import { useState, useCallback, useEffect } from 'react';
import SnowBackground from './components/SnowBackground';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import LandingPage from './components/LandingPage';
import QuizPage from './components/QuizPage';
import LoadingPage from './components/LoadingPage';
import ResultPage from './components/ResultPage';
import { QUESTIONS, REINDEER_TYPES } from './data/quizData';

// Pages enum
const PAGE = {
  HOME: 'home',
  LANDING: 'landing',
  QUIZ: 'quiz',
  LOADING: 'loading',
  RESULT: 'result',
};

// Calculate result from accumulated scores
function calculateResult(scores) {
  let maxKey = null;
  let maxVal = -Infinity;
  for (const [key, val] of Object.entries(scores)) {
    if (val > maxVal) {
      maxVal = val;
      maxKey = key;
    }
  }
  return maxKey || 'CHILL';
}

const initialScores = () =>
  Object.keys(REINDEER_TYPES).reduce((acc, k) => ({ ...acc, [k]: 0 }), {});

export default function App() {
  const [page, setPage] = useState(PAGE.HOME);
  const [currentQuiz, setCurrentQuiz] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState(initialScores);
  const [result, setResult] = useState(null);
  
  // Theme state
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Set theme on body
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleGoHome = useCallback(() => {
    setPage(PAGE.HOME);
    setCurrentQuiz(null);
  }, []);

  const handleSelectQuiz = useCallback((quizId) => {
    setCurrentQuiz(quizId);
    setPage(PAGE.LANDING);
  }, []);

  const handleStart = useCallback(() => {
    setCurrentQ(0);
    setScores(initialScores());
    setResult(null);
    setPage(PAGE.QUIZ);
  }, []);

  const handleAnswer = useCallback(
    (optionScores) => {
      // Accumulate scores
      setScores((prev) => {
        const next = { ...prev };
        for (const [key, val] of Object.entries(optionScores)) {
          if (next[key] !== undefined) next[key] += val;
        }
        return next;
      });

      const nextQ = currentQ + 1;
      if (nextQ >= QUESTIONS.length) {
        // Done — go to loading
        setPage(PAGE.LOADING);
      } else {
        setCurrentQ(nextQ);
      }
    },
    [currentQ]
  );

  const handleLoadingDone = useCallback(() => {
    setScores((currentScores) => {
      const r = calculateResult(currentScores);
      setResult(r);
      return currentScores;
    });
    setPage(PAGE.RESULT);
  }, []);

  const handleBack = useCallback(() => {
    if (currentQ === 0) {
      setPage(PAGE.LANDING);
    } else {
      setCurrentQ((q) => q - 1);
    }
  }, [currentQ]);

  const handleRetry = useCallback(() => {
    setPage(PAGE.LANDING);
  }, []);

  return (
    <div className={`app-wrapper theme-${theme}`}>
      <SnowBackground theme={theme} />
      <Navbar onHome={handleGoHome} theme={theme} toggleTheme={toggleTheme} />
      
      <main className="main-content">
        {page === PAGE.HOME && <HomePage onSelectQuiz={handleSelectQuiz} />}
        {page === PAGE.LANDING && currentQuiz === 'reindeer' && <LandingPage onStart={handleStart} />}
        {page === PAGE.QUIZ && (
          <QuizPage currentQ={currentQ} onAnswer={handleAnswer} onBack={handleBack} />
        )}
        {page === PAGE.LOADING && <LoadingPage onDone={handleLoadingDone} />}
        {page === PAGE.RESULT && result && (
          <ResultPage result={result} onRetry={handleRetry} />
        )}
      </main>

      <Footer />
    </div>
  );
}
