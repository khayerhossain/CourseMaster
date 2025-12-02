'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    } else if (!loading && user?.role !== 'admin') {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!user || user.role !== 'admin') return null;

  const analytics = [
    { label: 'Total Users', value: '12,543', change: '+12%', icon: '👥', color: 'from-blue-500 to-blue-600' },
    { label: 'Total Revenue', value: '$245,890', change: '+8%', icon: '💰', color: 'from-green-500 to-green-600' },
    { label: 'Active Courses', value: '156', change: '+5', icon: '📚', color: 'from-purple-500 to-purple-600' },
    { label: 'Monthly Subscriptions', value: '8,432', change: '+15%', icon: '💳', color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Sidebar */}
      <div className={`bg-white shadow-lg transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} h-screen fixed left-0 top-0 z-40`}>
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            {isSidebarOpen && (
              <h2 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Admin Panel
              </h2>
            )}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isSidebarOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                )}
              </svg>
            </button>
          </div>
        </div>
        <nav className="p-4 space-y-2">
          {[
            { icon: '📊', label: 'Analytics', path: '/admin' },
            { icon: '👥', label: 'Users', path: '/admin/users' },
            { icon: '📚', label: 'Courses', path: '/admin/courses' },
            { icon: '💰', label: 'Revenue', path: '/admin/revenue' },
            { icon: '⚙️', label: 'Settings', path: '/admin/settings' },
          ].map((item) => (
            <a
              key={item.path}
              href={item.path}
              className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-100 transition"
            >
              <span className="text-xl">{item.icon}</span>
              {isSidebarOpen && <span className="font-medium">{item.label}</span>}
            </a>
          ))}
        </nav>
      </div>

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <div className="p-6 md:p-8">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Admin <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Dashboard</span>
            </h1>
            <p className="text-gray-600">Manage your platform and track performance</p>
          </div>

          {/* Analytics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {analytics.map((stat, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl hover:shadow-xl transition-all hover:scale-105 transform animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-4xl">{stat.icon}</span>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} opacity-20`}></div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="flex items-center justify-between">
                  <div className="text-gray-600 text-sm">{stat.label}</div>
                  <span className="text-green-600 text-sm font-semibold">{stat.change}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Charts and Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <div className="glass-card p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Users</h2>
              <div className="space-y-3">
                {[
                  { name: 'John Doe', email: 'john@example.com', joined: '2 days ago' },
                  { name: 'Jane Smith', email: 'jane@example.com', joined: '5 days ago' },
                  { name: 'Mike Johnson', email: 'mike@example.com', joined: '1 week ago' },
                ].map((user, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
                      <span className="text-indigo-600 font-semibold">{user.name[0]}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-600">{user.email}</div>
                    </div>
                    <div className="text-sm text-gray-500">{user.joined}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Revenue Overview</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600">This Month</div>
                    <div className="text-2xl font-bold text-gray-900">$45,230</div>
                  </div>
                  <div className="text-green-600 font-semibold">+12.5%</div>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="text-sm text-gray-600">Last Month</div>
                    <div className="text-xl font-bold text-gray-900">$40,180</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


