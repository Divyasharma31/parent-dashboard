import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotificationsHub = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      {/* Page Header Section */}
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">Notifications</h1>
          <p className="text-on-surface-variant body-md">Stay updated with your child's latest academic progress and school alerts.</p>
        </div>
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 px-4 py-2 text-primary font-semibold hover:bg-surface-container-high transition-colors rounded-md group">
          <span className="material-symbols-outlined transition-transform group-hover:-translate-x-1" data-icon="arrow_back">arrow_back</span>
          <span>Go Back</span>
        </button>
      </div>

      {/* Filter & Action Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div className="flex bg-surface-container-low p-1 rounded-xl w-full md:w-auto overflow-x-auto">
          <button className="px-6 py-2 rounded-lg bg-white shadow-sm text-primary font-semibold text-sm">All</button>
          <button className="px-6 py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-colors">Academic</button>
          <button className="px-6 py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-colors">Attendance</button>
          <button className="px-6 py-2 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-colors">System</button>
        </div>
        <button className="px-5 py-2.5 bg-surface-container-high text-primary font-semibold rounded-md hover:bg-surface-container-highest transition-all flex items-center gap-2 text-sm whitespace-nowrap">
          <span className="material-symbols-outlined text-lg" data-icon="done_all">done_all</span>
          Mark all as read
        </button>
      </div>

      {/* Intelligent Canvas: Notifications List */}
      <div className="space-y-6">
        
        {/* AI Insight Item (Tertiary Highlight) */}
        <div className="group relative bg-white rounded-lg p-6 flex gap-5 items-start transition-all hover:translate-x-1 border-l-4 border-tertiary-container shadow-[0px_12px_32px_rgba(11,28,48,0.04)]">
          <div className="w-12 h-12 flex-shrink-0 bg-tertiary-fixed rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-tertiary" data-icon="psychology" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-lg text-on-surface leading-tight">AI Insight generated</h3>
              <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">2m ago</span>
            </div>
            <p className="text-on-surface-variant mb-3 leading-relaxed">Based on recent math quizzes, Ethan shows a 15% improvement in spatial reasoning. We've updated his learning path.</p>
            <div className="flex gap-2">
              <button className="text-sm font-semibold text-tertiary hover:underline">View Analysis</button>
            </div>
          </div>
          <div className="absolute top-6 right-6 w-2 h-2 bg-tertiary rounded-full"></div>
        </div>

        {/* Academic Item */}
        <div className="group relative bg-white rounded-lg p-6 flex gap-5 items-start transition-all hover:translate-x-1 shadow-[0px_12px_32px_rgba(11,28,48,0.04)]">
          <div className="w-12 h-12 flex-shrink-0 bg-primary-fixed rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-primary" data-icon="assignment" style={{ fontVariationSettings: "'FILL' 1" }}>assignment</span>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-lg text-on-surface leading-tight">New Assignment Posted</h3>
              <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">1h ago</span>
            </div>
            <p className="text-on-surface-variant mb-3 leading-relaxed">Biology: "Micro-ecosystems Project" is now available for submission. Due date: Oct 24th.</p>
            <button className="text-sm font-semibold text-primary hover:underline">Open Assignment</button>
          </div>
          <div className="absolute top-6 right-6 w-2 h-2 bg-primary rounded-full"></div>
        </div>

        {/* Grade Item */}
        <div className="group bg-white/60 rounded-lg p-6 flex gap-5 items-start transition-all hover:translate-x-1">
          <div className="w-12 h-12 flex-shrink-0 bg-secondary-fixed rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-secondary" data-icon="assessment" style={{ fontVariationSettings: "'FILL' 1" }}>assessment</span>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-lg text-on-surface leading-tight">Grade Published</h3>
              <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">4h ago</span>
            </div>
            <p className="text-on-surface-variant mb-3 leading-relaxed">Final marks for the Mid-term History Exam have been released. Ethan achieved an A-.</p>
            <button className="text-sm font-semibold text-primary hover:underline">View Report Card</button>
          </div>
        </div>

        {/* Attendance Alert (Warning State) */}
        <div className="group bg-error-container/30 rounded-lg p-6 flex gap-5 items-start transition-all hover:translate-x-1 border-l-4 border-error">
          <div className="w-12 h-12 flex-shrink-0 bg-error-container rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-error" data-icon="calendar_today" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-lg text-on-surface leading-tight">Attendance Alert</h3>
              <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Yesterday</span>
            </div>
            <p className="text-on-surface-variant leading-relaxed">Ethan was marked absent for the afternoon Physics session without prior notification.</p>
          </div>
          <div className="absolute top-6 right-6 w-2 h-2 bg-error rounded-full"></div>
        </div>

        {/* Remark Item */}
        <div className="group bg-white/60 rounded-lg p-6 flex gap-5 items-start transition-all hover:translate-x-1">
          <div className="w-12 h-12 flex-shrink-0 bg-surface-container-high rounded-xl flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface-variant" data-icon="forum" style={{ fontVariationSettings: "'FILL' 1" }}>forum</span>
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-bold text-lg text-on-surface leading-tight">Teacher Remark added</h3>
              <span className="text-xs font-medium text-on-surface-variant uppercase tracking-wider">Yesterday</span>
            </div>
            <p className="text-on-surface-variant mb-3 leading-relaxed">Mrs. Gable left a comment on the English Literature essay: "Excellent use of metaphor in the opening paragraph."</p>
            <button className="text-sm font-semibold text-primary hover:underline">Read Full Remark</button>
          </div>
        </div>

      </div>

      {/* Pagination / Load More */}
      <div className="pt-8 pb-20 flex justify-center">
        <button className="bg-primary text-white px-8 py-3 rounded-md font-semibold shadow-md hover:shadow-lg transition-all active:scale-95">
          Load previous notifications
        </button>
      </div>

    </div>
  );
};

export default NotificationsHub;
