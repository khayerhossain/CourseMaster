'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import Sidebar from '../../components/Sidebar';
import { useState } from 'react';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (!loading && user?.role === 'admin') {
      router.push('/admin');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user) return null;

  const stats = [
    { label: 'Enrolled Courses', value: '5', icon: '📚', color: 'from-blue-500 to-blue-600' },
    { label: 'Completed', value: '2', icon: '✅', color: 'from-green-500 to-green-600' },
    { label: 'In Progress', value: '3', icon: '⏳', color: 'from-yellow-500 to-yellow-600' },
    { label: 'Certificates', value: '2', icon: '🎓', color: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <Sidebar isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />
      <div className={`flex-1 transition-all duration-300 ${isCollapsed ? 'ml-20' : 'ml-64'}`}>
        <div className="p-6 md:p-8">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Welcome back, <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{user.name}</span>!
            </h1>
            <p className="text-gray-600">Here's your learning overview</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl hover:shadow-xl transition-all hover:scale-105 transform animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{stat.icon}</span>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} opacity-20`}></div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="glass-card p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Courses</h2>
              <div className="space-y-4">
                {[
                  { title: 'Complete Web Development Bootcamp', progress: 75 },
                  { title: 'Data Science with Python', progress: 45 },
                  { title: 'UI/UX Design Masterclass', progress: 30 },
                ].map((course, index) => (
                  <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-gray-900">{course.title}</span>
                      <span className="text-sm text-gray-600">{course.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-indigo-600 to-purple-600 h-2 rounded-full transition-all"
                        style={{ width: `${course.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Upcoming Deadlines</h2>
              <div className="space-y-4">
                {[
                  { title: 'Assignment: React Project', date: 'Due in 3 days', type: 'assignment' },
                  { title: 'Quiz: JavaScript Basics', date: 'Due in 5 days', type: 'quiz' },
                  { title: 'Final Exam: Web Development', date: 'Due in 2 weeks', type: 'exam' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                      {item.type === 'assignment' && '📝'}
                      {item.type === 'quiz' && '📋'}
                      {item.type === 'exam' && '📊'}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{item.title}</div>
                      <div className="text-sm text-gray-600">{item.date}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


