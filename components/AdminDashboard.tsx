import React, { useEffect, useState } from 'react';
import { User } from '../types';
import { sheetApi } from '../services/api';
import { GOOGLE_SCRIPT_URL } from '../constants';

interface Props {
  onExit: () => void;
}

export const AdminDashboard: React.FC<Props> = ({ onExit }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    const data = await sheetApi.getAllUsers();
    
    // Sort users: Finished users by score (desc) then time, then active users
    const sorted = [...data].sort((a, b) => {
      if (a.status === 'finished' && b.status !== 'finished') return -1;
      if (a.status !== 'finished' && b.status === 'finished') return 1;
      if (a.status === 'finished' && b.status === 'finished') {
        return (b.score || 0) - (a.score || 0);
      }
      return b.joinedAt - a.joinedAt;
    });
    
    setUsers(sorted);
    setLoading(false);
  };

  useEffect(() => {
    // Initial fetch
    fetchUsers();

    // Poll every 5 seconds
    const interval = setInterval(() => {
      fetchUsers();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const finishedUsers = users.filter(u => u.status === 'finished');
  const activeUsers = users.filter(u => u.status === 'taking_quiz');

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        
        {!GOOGLE_SCRIPT_URL && (
           <div className="mb-6 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4" role="alert">
              <p className="font-bold">Chưa cấu hình Google Sheet!</p>
              <p>Vui lòng cập nhật biến <code>GOOGLE_SCRIPT_URL</code> trong file <code>constants.ts</code>.</p>
           </div>
        )}

        <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
                <span className="bg-indigo-600 text-white p-2 rounded-lg">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                </span>
                Bảng Xếp Hạng & Giám Sát
            </h1>
            <div className="flex items-center gap-3">
                {loading && <span className="text-sm text-slate-400 animate-pulse">Đang cập nhật...</span>}
                <button onClick={onExit} className="text-slate-500 hover:text-slate-800 font-medium bg-white px-4 py-2 rounded-lg border shadow-sm">
                    Thoát
                </button>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Leaderboard */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                        <h2 className="font-bold text-lg text-slate-700">Xếp hạng (Đã nộp bài)</h2>
                        <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">{finishedUsers.length}</span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                                <tr>
                                    <th className="px-6 py-3">#</th>
                                    <th className="px-6 py-3">Họ Tên</th>
                                    <th className="px-6 py-3">Lớp</th>
                                    <th className="px-6 py-3 text-right">Điểm</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {finishedUsers.map((user, idx) => (
                                    <tr key={user.id} className="hover:bg-slate-50 transition-colors">
                                        <td className="px-6 py-4 text-slate-400 font-mono text-sm">
                                            {idx < 3 ? (
                                                <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full ${idx === 0 ? 'bg-yellow-100 text-yellow-600' : idx === 1 ? 'bg-gray-100 text-gray-600' : 'bg-orange-100 text-orange-600'}`}>
                                                    {idx + 1}
                                                </span>
                                            ) : (
                                                idx + 1
                                            )}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-slate-800">{user.name}</td>
                                        <td className="px-6 py-4 text-slate-500 text-sm">{user.className}</td>
                                        <td className="px-6 py-4 text-right">
                                            <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg font-bold">
                                                {user.score}/10
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {finishedUsers.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                                            {loading ? 'Đang tải dữ liệu...' : 'Chưa có ai nộp bài'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Live Status Sidebar */}
            <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-6">
                    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                        <h2 className="font-bold text-lg text-slate-700 flex items-center gap-2">
                            <span className="relative flex h-3 w-3">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
                            Đang làm bài
                        </h2>
                        <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-bold">{activeUsers.length}</span>
                    </div>
                    <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto">
                        {activeUsers.map(user => (
                            <div key={user.id} className="px-6 py-4 flex items-center gap-3 animate-pulse-slow">
                                <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-sm">
                                    {user.name.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-medium text-slate-800 text-sm">{user.name}</div>
                                    <div className="text-xs text-slate-500">{user.className} • Đang thi</div>
                                </div>
                            </div>
                        ))}
                         {activeUsers.length === 0 && (
                            <div className="px-6 py-8 text-center text-slate-400 text-sm">
                                {loading ? 'Đang tải...' : 'Không có ai đang làm bài'}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};