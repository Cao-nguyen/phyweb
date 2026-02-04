import React, { useMemo } from 'react';
import { QUESTIONS } from '../constants';
import { QuizSubmission } from '../types';
import { MathRenderer } from './MathRenderer';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ResultProps {
  submission: QuizSubmission;
  onGoHome: () => void;
}

export const Result: React.FC<ResultProps> = ({ submission, onGoHome }) => {
  
  const scorePercentage = Math.round((submission.score / 10) * 100);
  
  const chartData = useMemo(() => [
    { name: 'Đúng', value: submission.score, fill: '#10B981' },
    { name: 'Sai', value: submission.totalQuestions - submission.score, fill: '#EF4444' },
  ], [submission.score, submission.totalQuestions]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="bg-indigo-600 p-8 text-center text-white">
            <h2 className="text-3xl font-bold mb-2">Kết quả bài làm</h2>
            <div className="text-6xl font-extrabold mb-4">{submission.score}/10</div>
            <p className="text-indigo-100 text-lg">Bạn đã hoàn thành {scorePercentage}% bài thi</p>
          </div>
          
          <div className="p-6 md:p-8">
            <div className="h-48 w-full mb-6">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                        <XAxis type="number" domain={[0, 10]} hide />
                        <YAxis dataKey="name" type="category" width={50} />
                        <Tooltip cursor={{fill: 'transparent'}} />
                        <Bar dataKey="value" barSize={20} radius={[0, 4, 4, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-gray-800 mb-6">Chi tiết đáp án & Lời giải</h3>

        {/* Question Review List */}
        <div className="space-y-6">
          {QUESTIONS.map((q, index) => {
            const userAnswer = submission.answers[q.id];
            const isCorrect = userAnswer === q.correctAnswer;
            
            return (
              <div key={q.id} className={`bg-white rounded-xl shadow-md overflow-hidden border-l-4 ${isCorrect ? 'border-green-500' : 'border-red-500'}`}>
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <span className="inline-block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                        Câu {index + 1}
                      </span>
                      <h4 className="text-lg font-semibold text-gray-900">
                        <MathRenderer text={q.question} />
                      </h4>
                    </div>
                    <div className={`flex-shrink-0 ml-4 px-3 py-1 rounded-full text-sm font-bold ${isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {isCorrect ? 'Đúng' : 'Sai'}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {Object.entries(q.options).map(([key, val]) => {
                      let optionClass = "border-gray-200 bg-gray-50 text-gray-600";
                      
                      if (key === q.correctAnswer) {
                        optionClass = "border-green-500 bg-green-50 text-green-700 font-medium ring-1 ring-green-500";
                      } else if (key === userAnswer && !isCorrect) {
                        optionClass = "border-red-500 bg-red-50 text-red-700 ring-1 ring-red-500";
                      } else if (key === userAnswer && isCorrect) {
                        // handled by first if, strictly speaking key===correct
                      }

                      return (
                        <div key={key} className={`p-3 rounded-lg border text-sm flex items-start ${optionClass}`}>
                          <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white border border-current mr-2 flex-shrink-0 text-xs font-bold">
                            {key}
                          </span>
                          <span><MathRenderer text={val} /></span>
                        </div>
                      );
                    })}
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 text-sm text-blue-900">
                    <div className="flex items-center mb-2 font-bold text-blue-700">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        Lời giải chi tiết:
                    </div>
                    <div className="leading-relaxed">
                        <MathRenderer text={q.explanation} />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="mt-8 text-center pb-12">
            <button 
                onClick={onGoHome}
                className="px-8 py-3 bg-gray-800 text-white rounded-lg font-bold hover:bg-gray-700 transition-all shadow-lg"
            >
                Trở về trang chủ
            </button>
        </div>
      </div>
    </div>
  );
};