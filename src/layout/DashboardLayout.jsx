import React from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import { Outlet } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <>
      <Sidebar />
      <main className="md:ml-72 min-h-screen">
        <Navbar />
        <Outlet />
      </main>
      <BottomNav />
    </>
  );
};

export default DashboardLayout;
