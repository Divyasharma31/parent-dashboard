import React from 'react';
import DashboardLayout from '../layout/DashboardLayout';
import StudentHeader from '../components/dashboard/StudentHeader';
import SummaryCards from '../components/dashboard/SummaryCards';
import PerformanceChart from '../components/dashboard/PerformanceChart';
import AIInsights from '../components/dashboard/AIInsights';
import RecentActivity from '../components/dashboard/RecentActivity';
import QuickActions from '../components/dashboard/QuickActions';

const ParentDashboard = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <StudentHeader />
      <SummaryCards />
      
      {/* Middle Section: Performance & Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <PerformanceChart />
        <AIInsights />
      </section>

      {/* Bottom Section: Activity & Actions */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
        <RecentActivity />
        <QuickActions />
      </section>
    </div>
  );
};

export default ParentDashboard;
