import React, { useState } from 'react';
import { Login } from './components/Login';
import { Quiz } from './components/Quiz';
import { Result } from './components/Result';
import { AdminDashboard } from './components/AdminDashboard';
import { User, QuizSubmission, ViewState } from './types';
import { sheetApi } from './services/api';
import { QUESTIONS } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [submission, setSubmission] = useState<QuizSubmission | null>(null);

  const handleJoin = async (name: string, className: string) => {
    try {
      const user = await sheetApi.joinUser(name, className);
      setCurrentUser(user);
      setView('quiz');
    } catch (error) {
      alert("Lỗi kết nối đến Google Sheet. Vui lòng kiểm tra lại URL trong code.");
    }
  };

  const handleSubmitQuiz = async (answers: Record<number, string>) => {
    if (!currentUser) return;

    // Calculate score locally
    let correctCount = 0;
    QUESTIONS.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const sub: QuizSubmission = {
      userId: currentUser.id,
      answers,
      score: correctCount,
      totalQuestions: QUESTIONS.length
    };

    // Update Google Sheet
    // We don't await this strictly to show results immediately, 
    // but in a strict app we might show a spinner.
    await sheetApi.submitScore(currentUser.id, correctCount);

    setSubmission(sub);
    setView('result');
  };

  const handleAdminEnter = () => {
    setView('admin');
  };

  const handleGoHome = () => {
    setCurrentUser(null);
    setSubmission(null);
    setView('login');
  };

  return (
    <div className="font-sans">
      {view === 'login' && (
        <Login onJoin={handleJoin} onAdminEnter={handleAdminEnter} />
      )}
      
      {view === 'quiz' && currentUser && (
        <Quiz 
          onSubmit={handleSubmitQuiz} 
          userName={currentUser.name} 
        />
      )}
      
      {view === 'result' && submission && (
        <Result 
          submission={submission} 
          onGoHome={handleGoHome} 
        />
      )}
      
      {view === 'admin' && (
        <AdminDashboard onExit={handleGoHome} />
      )}
    </div>
  );
};

export default App;