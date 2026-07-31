/**
 * Smart Assignment Engine for Garbage Collectors
 * Automatically assigns complaints based on location, availability, and workload.
 */

// Haversine distance in km
export const calculateDistanceKm = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round((R * c) * 10) / 10;
};

export const autoAssignCollector = (complaint, collectors, existingComplaints = []) => {
  if (!collectors || collectors.length === 0) return null;

  // Filter collectors who are available or active
  const candidateCollectors = collectors.filter(c => c.status !== 'Offline');
  const availableList = candidateCollectors.length > 0 ? candidateCollectors : collectors;

  let bestCollector = null;
  let minScore = Infinity;

  availableList.forEach(collector => {
    // Calculate distance
    const dist = calculateDistanceKm(
      complaint.location.lat,
      complaint.location.lng,
      collector.currentLocation.lat,
      collector.currentLocation.lng
    );

    // Calculate active assigned tasks count for this collector
    const activeTasksCount = existingComplaints.filter(c => 
      c.assignedCollectorId === collector.id && 
      (c.status === 'Assigned' || c.status === 'In Progress')
    ).length;

    // Score formula: Distance (km) * 1.5 + Active Tasks * 3.0
    // Lower score = better match
    const score = (dist * 1.5) + (activeTasksCount * 3.0);

    if (score < minScore) {
      minScore = score;
      bestCollector = {
        ...collector,
        distanceKm: dist,
        activeTasks: activeTasksCount
      };
    }
  });

  return bestCollector;
};
