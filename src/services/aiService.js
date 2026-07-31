/**
 * Mock analysis service for EcoClean.
 * The app is designed to run fully offline with local mock data.
 */

// Heuristic feature extraction database for instant responsive analysis
const SAMPLE_PRESETS = [
  {
    keywords: ['plastic', 'bottle', 'wrapper'],
    wasteType: 'Plastic',
    wasteSize: 'Medium',
    priority: 'Medium',
    confidence: 0.94,
    suggestions: 'Recyclable PET bottles and packaging. Standard pickup with plastic segregation bin recommended within 12 hours.',
    hazardLevel: 'Low'
  },
  {
    keywords: ['organic', 'food', 'compost', 'wet', 'waste'],
    wasteType: 'Organic',
    wasteSize: 'Large',
    priority: 'High',
    confidence: 0.96,
    suggestions: 'Perishable organic food waste creating odor. Rapid dispatch within 4 hours required to prevent pest infestation.',
    hazardLevel: 'Medium'
  },
  {
    keywords: ['electronic', 'circuit', 'e-waste', 'wire', 'battery'],
    wasteType: 'E-waste',
    wasteSize: 'Small',
    priority: 'Critical',
    confidence: 0.98,
    suggestions: 'Hazardous electronic waste containing heavy metals & lithium components. Special Hazmat protocol & certified e-waste bin required!',
    hazardLevel: 'High'
  },
  {
    keywords: ['glass', 'broken', 'bottle', 'window'],
    wasteType: 'Glass',
    wasteSize: 'Small',
    priority: 'High',
    confidence: 0.92,
    suggestions: 'Sharp broken glass hazard near public footpaths. High priority pickup with puncture-resistant protective gloves mandatory.',
    hazardLevel: 'High'
  },
  {
    keywords: ['metal', 'can', 'iron', 'scrap'],
    wasteType: 'Metal',
    wasteSize: 'Medium',
    priority: 'Medium',
    confidence: 0.89,
    suggestions: 'Scrap metal and aluminum beverage cans. Recyclable metal recovery stream pickup within 24 hours.',
    hazardLevel: 'Low'
  },
  {
    keywords: ['mixed', 'heap', 'dump', 'overflow'],
    wasteType: 'Mixed',
    wasteSize: 'Large',
    priority: 'Critical',
    confidence: 0.95,
    suggestions: 'Massive unsorted garbage pile blocking drainage. Hydraulic compactor truck & multi-collector team recommended within 2 hours.',
    hazardLevel: 'High'
  }
];

export const analyzeGarbageImage = async (imageSrc) => {
  await new Promise(resolve => setTimeout(resolve, 1200));

  const hash = imageSrc.length % SAMPLE_PRESETS.length;
  const match = SAMPLE_PRESETS[hash] || SAMPLE_PRESETS[0];

  return {
    ...match,
    source: 'EcoClean Mock Vision'
  };
};

/**
 * Duplicate Detection Engine
 * Checks existing complaints in database within ~150 meters
 */
export const checkForDuplicates = (newLocation, existingComplaints, radiusMeters = 150) => {
  if (!newLocation || !newLocation.lat || !newLocation.lng) return null;

  for (const item of existingComplaints) {
    if (item.status === 'Completed') continue;

    const dist = calculateDistanceMeters(
      newLocation.lat,
      newLocation.lng,
      item.location.lat,
      item.location.lng
    );

    if (dist <= radiusMeters) {
      return {
        existingId: item.id,
        distanceMeters: Math.round(dist),
        originalComplaint: item
      };
    }
  }
  return null;
};

// Haversine Distance helper in meters
const calculateDistanceMeters = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3; // Earth radius in meters
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};
