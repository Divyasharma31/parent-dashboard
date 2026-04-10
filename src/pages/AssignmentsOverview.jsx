import React from 'react';

const AssignmentsOverview = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 relative">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Assignments</h1>
          <p className="text-on-surface-variant font-body">Track, review, and manage upcoming and completed coursework.</p>
        </div>
      </div>

      {/* AI Insight Bento Card */}
      <div className="mb-10 p-6 bg-gradient-to-r from-primary to-primary-container rounded-xl shadow-lg relative overflow-hidden group">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
          </div>
          <div>
            <p className="text-white/80 text-xs font-medium uppercase tracking-widest">AI Intelligence Insight</p>
            <h2 className="text-white text-xl font-headline font-bold">Physics lab report is due tomorrow.</h2>
          </div>
          <button className="ml-auto px-5 py-2 bg-white text-primary font-semibold rounded-md shadow-sm hover:bg-surface-container-high transition-colors text-sm">Review Now</button>
        </div>
      </div>

      {/* Metric Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-surface-container-lowest p-6 rounded-lg shadow-[0px_12px_32px_rgba(11,28,48,0.04)] border border-transparent hover:border-outline-variant/20 transition-all flex justify-between items-start">
          <div>
            <p className="text-on-surface-variant font-medium text-sm mb-1">Total Assignments</p>
            <h3 className="text-4xl font-headline font-extrabold text-on-surface tracking-tight">24</h3>
          </div>
          <div className="p-3 bg-surface-container-low rounded-md">
            <span className="material-symbols-outlined text-primary">analytics</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-lg shadow-[0px_12px_32px_rgba(11,28,48,0.04)] border border-transparent hover:border-outline-variant/20 transition-all flex justify-between items-start">
          <div>
            <p className="text-on-surface-variant font-medium text-sm mb-1">Submitted</p>
            <h3 className="text-4xl font-headline font-extrabold text-secondary tracking-tight">22</h3>
          </div>
          <div className="p-3 bg-secondary-fixed rounded-md">
            <span className="material-symbols-outlined text-secondary">check_circle</span>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-lg shadow-[0px_12px_32px_rgba(11,28,48,0.04)] border border-transparent hover:border-outline-variant/20 transition-all flex justify-between items-start">
          <div>
            <p className="text-on-surface-variant font-medium text-sm mb-1">Pending</p>
            <h3 className="text-4xl font-headline font-extrabold text-tertiary tracking-tight">2</h3>
          </div>
          <div className="p-3 bg-tertiary-fixed rounded-md">
            <span className="material-symbols-outlined text-tertiary">pending_actions</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <div className="flex-1 space-y-4">
          {/* List Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
            <h4 className="font-headline font-bold text-xl text-on-surface">Assignment Roadmap</h4>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select className="appearance-none bg-surface-container-low border-none rounded-md px-4 py-2 pr-10 text-sm font-medium text-on-surface focus:ring-2 focus:ring-surface-tint">
                  <option>All Subjects</option>
                  <option>Physics</option>
                  <option>Mathematics</option>
                  <option>Literature</option>
                  <option>History</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">expand_more</span>
              </div>
              <div className="relative">
                <select className="appearance-none bg-surface-container-low border-none rounded-md px-4 py-2 pr-10 text-sm font-medium text-on-surface focus:ring-2 focus:ring-surface-tint">
                  <option>All Status</option>
                  <option>Submitted</option>
                  <option>Pending</option>
                  <option>Graded</option>
                </select>
                <span className="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">filter_list</span>
              </div>
            </div>
          </div>

          {/* Assignment List */}
          <div className="group bg-surface-container-lowest p-6 rounded-lg shadow-[0px_12px_32px_rgba(11,28,48,0.04)] hover:shadow-[0px_12px_32px_rgba(11,28,48,0.08)] transition-all cursor-pointer flex items-center gap-8">
            <div className="flex-shrink-0 w-16 h-16 bg-surface-container-low rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-3xl">science</span>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Physics</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="text-xs font-medium text-on-surface-variant">Lab Experiment #4</span>
              </div>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">Quantum Mechanics Introduction Lab Report</h4>
            </div>
            <div className="text-right flex-shrink-0 min-w-[120px]">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Deadline</p>
              <p className="text-sm font-semibold text-error">Tomorrow, 11:59 PM</p>
            </div>
            <div className="flex-shrink-0 min-w-[100px] flex justify-end">
              <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant text-[11px] font-bold rounded-full uppercase tracking-tighter">Pending</span>
            </div>
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
          </div>

          <div className="group bg-surface-container-lowest p-6 rounded-lg shadow-[0px_12px_32px_rgba(11,28,48,0.04)] hover:shadow-[0px_12px_32px_rgba(11,28,48,0.08)] transition-all cursor-pointer flex items-center gap-8">
            <div className="flex-shrink-0 w-16 h-16 bg-surface-container-low rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-3xl">calculate</span>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Mathematics</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="text-xs font-medium text-on-surface-variant">Unit 3</span>
              </div>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">Advanced Calculus - Complex Integrals</h4>
            </div>
            <div className="text-right flex-shrink-0 min-w-[120px]">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Completed</p>
              <p className="text-sm font-semibold text-slate-600">Oct 24, 2023</p>
            </div>
            <div className="flex-shrink-0 min-w-[100px] flex justify-end">
              <span className="px-3 py-1 bg-secondary-fixed text-on-secondary-fixed-variant text-[11px] font-bold rounded-full uppercase tracking-tighter">Submitted</span>
            </div>
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
          </div>

          <div className="group bg-surface-container-lowest p-6 rounded-lg shadow-[0px_12px_32px_rgba(11,28,48,0.04)] hover:shadow-[0px_12px_32px_rgba(11,28,48,0.08)] transition-all cursor-pointer flex items-center gap-8">
            <div className="flex-shrink-0 w-16 h-16 bg-surface-container-low rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined text-tertiary text-3xl">menu_book</span>
            </div>
            <div className="flex-grow">
              <div className="flex items-center gap-3 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Literature</span>
                <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                <span className="text-xs font-medium text-on-surface-variant">Weekly Essay</span>
              </div>
              <h4 className="text-lg font-headline font-bold text-on-surface group-hover:text-primary transition-colors">Themes of Rebellion in 'The Great Gatsby'</h4>
            </div>
            <div className="text-right flex-shrink-0 min-w-[120px]">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Grade</p>
              <p className="text-sm font-extrabold text-primary">94 / 100</p>
            </div>
            <div className="flex-shrink-0 min-w-[100px] flex justify-end">
              <span className="px-3 py-1 bg-primary-fixed text-on-primary-fixed-variant text-[11px] font-bold rounded-full uppercase tracking-tighter">Graded</span>
            </div>
            <span className="material-symbols-outlined text-slate-300 group-hover:text-primary transition-colors">arrow_forward_ios</span>
          </div>

        </div>
        
        {/* Quick Statistics Sidebar */}
        <div className="w-full lg:w-80 glass-card bg-white/60 p-6 rounded-xl shadow-sm border border-white/20 self-start">
          <h5 className="font-headline font-bold text-on-surface mb-4">Quick Statistics</h5>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-on-surface-variant">Submission Rate</span>
              <span className="text-xs font-bold text-primary">91.6%</span>
            </div>
            <div className="w-full bg-surface-container-high rounded-full h-1.5">
              <div className="bg-primary h-1.5 rounded-full" style={{ width: "91.6%" }}></div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-on-surface-variant">Avg. Grade (Overall)</span>
              <span className="text-xs font-bold text-secondary">A- (89%)</span>
            </div>
            <div className="pt-4 border-t border-slate-200 mt-2">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Upcoming Tests</p>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-error"></div>
                <span className="text-xs font-medium text-on-surface">World History Midterm</span>
              </div>
              <p className="text-[9px] text-slate-400 ml-5">Oct 28, 2023</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default AssignmentsOverview;
