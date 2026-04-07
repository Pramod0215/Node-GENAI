import React, { useState, useEffect } from 'react';
import type { DashboardStats } from '@/types';

const DashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching dashboard stats
    setTimeout(() => {
      setStats({
        totalPatients: 245,
        totalAppointments: 89,
        pendingBills: 12,
        completedAppointments: 156,
        averageRating: 4.8,
      });
      setIsLoading(false);
    }, 1000);
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-1 md:mt-2 text-sm md:text-base">Welcome back! Here's your hospital overview.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs md:text-sm font-medium">Total Patients</p>
              <p className="text-2xl md:text-3xl font-bold text-gray-800 mt-2">{stats?.totalPatients}</p>
            </div>
            <div className="text-3xl md:text-4xl p-2 md:p-4 rounded-lg bg-blue-50 text-blue-600">👥</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs md:text-sm font-medium">Total Appointments</p>
              <p className="text-2xl md:text-3xl font-bold text-gray-800 mt-2">{stats?.totalAppointments}</p>
            </div>
            <div className="text-3xl md:text-4xl p-2 md:p-4 rounded-lg bg-green-50 text-green-600">📅</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 border-l-4 border-orange-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs md:text-sm font-medium">Pending Bills</p>
              <p className="text-2xl md:text-3xl font-bold text-gray-800 mt-2">{stats?.pendingBills}</p>
            </div>
            <div className="text-3xl md:text-4xl p-2 md:p-4 rounded-lg bg-orange-50 text-orange-600">💳</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 md:p-6 border-l-4 border-red-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-xs md:text-sm font-medium">Completed</p>
              <p className="text-2xl md:text-3xl font-bold text-gray-800 mt-2">{stats?.completedAppointments}</p>
            </div>
            <div className="text-3xl md:text-4xl p-2 md:p-4 rounded-lg bg-red-50 text-red-600">✓</div>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
        <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Recent Appointments</h2>
          <div className="space-y-3 md:space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center gap-3 md:gap-4 pb-3 md:pb-4 border-b border-gray-200 last:border-b-0">
                <div className="w-10 md:w-12 h-10 md:h-12 bg-blue-100 rounded-full flex items-center justify-center text-lg md:text-xl flex-shrink-0 text-blue-600 font-semibold">
                  👤
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm md:text-base truncate">Patient Name</p>
                  <p className="text-xs md:text-sm text-gray-600">Today at 2:00 PM</p>
                </div>
                <span className="px-2 md:px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold whitespace-nowrap">
                  Completed
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
          <h2 className="text-lg md:text-xl font-bold text-gray-800 mb-4">Pending Tasks</h2>
          <div className="space-y-3 md:space-y-4">
            {[1, 2, 3].map((item) => (
              <div key={item} className="flex items-center gap-3 md:gap-4 pb-3 md:pb-4 border-b border-gray-200 last:border-b-0">
                <input type="checkbox" className="w-4 h-4 text-blue-600 rounded flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm md:text-base truncate">Review Patient Report</p>
                  <p className="text-xs md:text-sm text-gray-600">Due tomorrow</p>
                </div>
                <span className="text-orange-600 text-lg flex-shrink-0">!</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
