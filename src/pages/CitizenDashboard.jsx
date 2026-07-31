import React, { useMemo } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useData } from '../context/DataContext.jsx';
import CitizenPortal from '../components/CitizenPortal.jsx';

export default function CitizenDashboard() {
  const { user } = useAuth();
  const { reports, addReport, mergeDuplicate } = useData();

  const userComplaints = useMemo(
    () => reports.filter((report) => report.reportedById === user.id),
    [reports, user.id]
  );

  const userPoints = Math.max(280, userComplaints.length * 40 + 180);

  const leaderboard = useMemo(
    () => [
      { rank: 1, name: 'Aarav Patel', points: 650, badge: '🏆 Eco Legend', reports: 13 },
      { rank: 2, name: `${user.name} (You)`, points: userPoints, badge: '🌿 Green Hero', reports: userComplaints.length },
      { rank: 3, name: 'Sneha Gupta', points: 380, badge: '🌱 Eco Warrior', reports: 7 },
      { rank: 4, name: 'Vikram Singh', points: 290, badge: '🌱 Eco Warrior', reports: 5 },
      { rank: 5, name: 'Deepika Rao', points: 210, badge: '☘️ Green Citizen', reports: 4 }
    ],
    [user.name, userPoints, userComplaints.length]
  );

  const liveComplaints = useMemo(
    () => reports.filter((report) => report.status !== 'Completed').slice(0, 6),
    [reports]
  );

  const handleAddComplaint = (payload) => {
    addReport({
      ...payload,
      reportedById: user.id,
      reportedByName: user.name
    });
  };

  return (
    <CitizenPortal
      complaints={userComplaints}
      liveComplaints={liveComplaints}
      userPoints={userPoints}
      leaderboard={leaderboard}
      onAddComplaint={handleAddComplaint}
      onMergeDuplicate={mergeDuplicate}
    />
  );
}
