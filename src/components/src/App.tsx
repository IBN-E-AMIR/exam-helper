import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Settings } from './pages/Settings';
import { ComingSoon } from './pages/ComingSoon';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/subjects" element={<ComingSoon titleKey="navSubjects" />} />
        <Route path="/notes" element={<ComingSoon titleKey="navNotes" />} />
        <Route path="/papers" element={<ComingSoon titleKey="navPapers" />} />
        <Route path="/viva" element={<ComingSoon titleKey="navViva" />} />
        <Route path="/planner" element={<ComingSoon titleKey="navPlanner" />} />
        <Route path="/progress" element={<ComingSoon titleKey="navProgress" />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
