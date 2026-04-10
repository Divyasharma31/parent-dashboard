import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const getNavLinkClass = ({ isActive }) => {
    const baseClass = "flex items-center gap-3 px-4 py-3 font-bold rounded-xl transition-all duration-200 ";
    return baseClass + (isActive 
      ? "bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-sm translate-x-1" 
      : "text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50");
  };

  return (
    <aside className="h-screen w-72 fixed left-0 top-0 z-50 bg-slate-50 dark:bg-slate-950 flex flex-col gap-2 p-4 shadow-xl shadow-slate-900/5 dark:shadow-none hidden md:flex">
      <div className="mb-8 px-4 py-2">
        <span className="text-lg font-black text-blue-800 dark:text-blue-300">ScholarFlow Pro</span>
      </div>
      <div className="flex items-center gap-3 p-4 mb-6 rounded-xl bg-slate-100 dark:bg-slate-900">
        <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white overflow-hidden">
          <img 
            className="w-full h-full object-cover" 
            alt="Professional portrait of a middle-aged man with glasses, Alexander Pierce, Guardian Profile" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDP3jfyRT4iY4LkdJUOnHyneVusf_7ngMcO-5-pONgEQ9smtNxpcbzzzEuo-76ZHnBeHODjFa2U1W5Gf-VGwfpJxXUj8VKwgRVk8dO_kl5i1y0Oc4ATMcaGD5c9FWu3GU5CRDdajVDtt2gybsx8YbTxY5trcbY0I4CGR90lpMvhqtJig81tkqqgqvlqjE3mghurDnFqga2HYCmlN1UuMj0aMb--GYL_T2ky-vdJShDA0reevT0Zoc2gcjVt1VwsCqbh5ZSnPOBcrw"
          />
        </div>
        <div>
          <p className="font-manrope font-bold text-sm text-on-surface">Alexander Pierce</p>
          <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Guardian ID: #8821</p>
        </div>
      </div>
      
      <nav className="flex-1 space-y-1">
        <NavLink to="/" end className={getNavLinkClass}>
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>dashboard</span>
          <span className="text-sm font-inter">Dashboard</span>
        </NavLink>
        <NavLink to="/child-overview" className={getNavLinkClass}>
          <span className="material-symbols-outlined">child_care</span>
          <span className="text-sm font-inter">Child Overview</span>
        </NavLink>
        <NavLink to="/attendance" className={getNavLinkClass}>
          <span className="material-symbols-outlined">calendar_today</span>
          <span className="text-sm font-inter">Attendance</span>
        </NavLink>
        <NavLink to="/assignments" className={getNavLinkClass}>
          <span className="material-symbols-outlined">assignment</span>
          <span className="text-sm font-inter">Assignments</span>
        </NavLink>
        <NavLink to="/grades" className={getNavLinkClass}>
          <span className="material-symbols-outlined">assessment</span>
          <span className="text-sm font-inter">Grades &amp; Report Card</span>
        </NavLink>
        <NavLink to="/ai-insights" className={getNavLinkClass}>
          <span className="material-symbols-outlined">psychology</span>
          <span className="text-sm font-inter">AI Insights</span>
        </NavLink>
      </nav>
      
      <div className="mt-auto pt-4 space-y-1">
        <NavLink to="/settings" className={getNavLinkClass}>
          <span className="material-symbols-outlined">settings</span>
          <span className="text-sm font-inter">Settings</span>
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
