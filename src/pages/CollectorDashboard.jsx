import React from 'react';
import { useData } from '../context/DataContext.jsx';
import CollectorPortal from '../components/CollectorPortal.jsx';

export default function CollectorDashboard() {
  const { reports, collectors, updateReportStatus } = useData();

  return (
    <CollectorPortal
      complaints={reports}
      collectors={collectors}
      onUpdateStatus={updateReportStatus}
    />
  );
}
