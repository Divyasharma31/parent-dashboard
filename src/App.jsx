import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layout/DashboardLayout';
import ParentDashboard from './pages/ParentDashboard';

import ChildOverview from './pages/ChildOverview';
import AttendanceTracker from './pages/AttendanceTracker';
import AssignmentsOverview from './pages/AssignmentsOverview';
import GradesAssessmentHub from './pages/GradesAssessmentHub';
import AIInsightsRecommendations from './pages/AIInsightsRecommendations';
import ParentPortalSettings from './pages/ParentPortalSettings';
import NotificationsHub from './pages/NotificationsHub';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<ParentDashboard />} />
          <Route path="child-overview" element={<ChildOverview />} />
          <Route path="attendance" element={<AttendanceTracker />} />
          <Route path="assignments" element={<AssignmentsOverview />} />
          <Route path="grades" element={<GradesAssessmentHub />} />
          <Route path="ai-insights" element={<AIInsightsRecommendations />} />
          <Route path="settings" element={<ParentPortalSettings />} />
          <Route path="notifications" element={<NotificationsHub />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;