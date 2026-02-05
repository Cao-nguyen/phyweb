import React, { useState, useEffect, useRef } from 'react';
import { QUESTIONS } from '../constants';
import { MathRenderer } from './MathRenderer';

interface QuizProps {
  onSubmit: (answers: Record<number, string>) => Promise<void>;
  userName: string;
}

export const Quiz: React.FC<QuizProps> = ({ onSubmit, userName }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sử dụng Ref để lưu trữ state answers mới nhất
  // Giúp truy cập được dữ liệu đúng bên trong hàm setInterval (closure)
  const answersRef = useRef(answers);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Hết giờ: Gọi nộp bài ngay lập tức với dữ liệu từ Ref
          // Không gọi qua handleSubmit để tránh check isSubmitting (vì đây là bắt buộc)
          onSubmit(answersRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSelectOption = (option: string) => {
    setAnswers({
      ...answers,
      [QUESTIONS[currentQuestionIndex].id]: option
    });
  };

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    await onSubmit(answers);
    setIsSubmitting(false);
  };

  const currentQ = QUESTIONS[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === QUESTIONS.length - 1;
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;
  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-gray-800">PhysQuiz Pro</h2>
            <p className="text-sm text-gray-500">Thí sinh: <span className="font-medium text-indigo-600">{userName}</span></p>
          </div>
          <div className="flex items-center space-x-4">
             <div className={`px-4 py-2 rounded-full font-mono font-bold ${timeLeft < 60 ? 'bg-red-100 text-red-600' : 'bg-indigo-50 text-indigo-600'}`}>
                {formatTime(timeLeft)}
             </div>
          </div>
        </div>
        {/* Progress Bar */}
        <div className="h-1 w-full bg-gray-200">
          <div 
            className="h-1 bg-indigo-600 transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
          <div className="mb-6">
            <span className="inline-block bg-indigo-100 text-indigo-700 text-xs px-2 py-1 rounded-md font-bold mb-2">
              Câu {currentQuestionIndex + 1} / {QUESTIONS.length}
            </span>
            <h3 className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed">
              <MathRenderer text={currentQ.question} />
            </h3>
          </div>

          <div className="space-y-3">
            {Object.entries(currentQ.options).map(([key, value]) => {
              const isSelected = answers[currentQ.id] === key;
              return (
                <button
                  key={key}
                  disabled={isSubmitting}
                  onClick={() => handleSelectOption(key)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-start group ${
                    isSelected 
                      ? 'border-indigo-600 bg-indigo-50 shadow-md' 
                      : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mr-4 border transition-colors ${
                    isSelected ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-500 border-gray-300 group-hover:border-indigo-400'
                  }`}>
                    {key}
                  </div>
                  <div className="pt-1 text-gray-700 font-medium">
                    <MathRenderer text={value} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer Controls */}
      <footer className="bg-white border-t p-4 sticky bottom-0">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <button
            onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
            disabled={currentQuestionIndex === 0 || isSubmitting}
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              currentQuestionIndex === 0 
                ? 'text-gray-300 cursor-not-allowed' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            Quay lại
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className={`px-8 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold shadow-lg transform active:scale-95 transition-all flex items-center ${isSubmitting ? 'opacity-70 cursor-wait' : ''}`}
            >
              {isSubmitting ? 'Đang nộp...' : 'Nộp bài'}
            </button>
          ) : (
            <button
              onClick={() => setCurrentQuestionIndex(prev => Math.min(QUESTIONS.length - 1, prev + 1))}
              disabled={isSubmitting}
              className="px-8 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-md transform active:scale-95 transition-all"
            >
              Tiếp theo
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};