import React from 'react';
import { useData } from '../context/DataContext.jsx';
import AdminPortal from '../components/AdminPortal.jsx';

export default function AdminDashboard() {
  const { reports, collectors, assignCollector, autoAssignAllPending } = useData();

  return (
    <AdminPortal
      complaints={reports}
      collectors={collectors}
      onAssignCollector={assignCollector}
      onAutoAssignAll={autoAssignAllPending}
    />
  );
}
