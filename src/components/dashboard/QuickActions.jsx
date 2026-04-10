import React from 'react';

const QuickActions = () => {
  return (
    <div className="bg-surface-container-low p-8 rounded-lg">
      <h3 className="text-xl font-bold font-headline mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        <a className="bg-surface-container-lowest p-6 rounded-md hover:shadow-md transition-all group flex flex-col items-center justify-center text-center gap-3" href="#">
          <span className="material-symbols-outlined text-3xl text-primary group-hover:scale-110 transition-transform">event_available</span>
          <span className="font-bold text-sm text-on-surface">View Attendance</span>
        </a>
        <a className="bg-surface-container-lowest p-6 rounded-md hover:shadow-md transition-all group flex flex-col items-center justify-center text-center gap-3" href="#">
          <span className="material-symbols-outlined text-3xl text-secondary group-hover:scale-110 transition-transform">analytics</span>
          <span className="font-bold text-sm text-on-surface">View Grades</span>
        </a>
        <a className="bg-surface-container-lowest p-6 rounded-md hover:shadow-md transition-all group flex flex-col items-center justify-center text-center gap-3" href="#">
          <span className="material-symbols-outlined text-3xl text-tertiary group-hover:scale-110 transition-transform">edit_document</span>
          <span className="font-bold text-sm text-on-surface">View Assignments</span>
        </a>
        <a className="bg-surface-container-lowest p-6 rounded-md hover:shadow-md transition-all group flex flex-col items-center justify-center text-center gap-3" href="#">
          <span className="material-symbols-outlined text-3xl text-primary group-hover:scale-110 transition-transform">bolt</span>
          <span className="font-bold text-sm text-on-surface">View AI Insights</span>
        </a>
      </div>
    </div>
  );
};

export default QuickActions;
