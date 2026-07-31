export const mockUsers = [
    {
        id: 'citizen-1',
        name: 'Sara Green',
        email: 'citizen@test.com',
        password: 'Citizen123',
        role: 'citizen',
        avatar: 'SG',
        location: 'Connaught Place, Delhi',
        points: 320,
        rewardsUnlocked: 2
    },
    {
        id: 'collector-1',
        name: 'Rohan Patel',
        email: 'collector@test.com',
        password: 'Collector123',
        role: 'collector',
        avatar: 'RP',
        location: 'Chanakyapuri Green Belt',
        points: 180,
        rewardsUnlocked: 1
    },
    {
        id: 'admin-1',
        name: 'Priya Das',
        email: 'admin@test.com',
        password: 'Admin123',
        role: 'admin',
        avatar: 'PD',
        location: 'New Delhi Operations',
        points: 410,
        rewardsUnlocked: 3
    },
    {
        id: 'citizen-2',
        name: 'Aman Verma',
        email: 'aman@test.com',
        password: 'Aman123',
        role: 'citizen',
        avatar: 'AV',
        location: 'Kingdom of Dreams',
        points: 220,
        rewardsUnlocked: 1
    },
    {
        id: 'collector-2',
        name: 'Meera Iyer',
        email: 'meera@test.com',
        password: 'Meera123',
        role: 'collector',
        avatar: 'MI',
        location: 'Barakhamba Road',
        points: 160,
        rewardsUnlocked: 0
    }
];

export const mockCollectors = [
    {
        id: 'collector-1',
        name: 'Rohan Patel',
        status: 'On Task',
        area: 'Chanakyapuri Green Belt',
        completedTasks: 18
    },
    {
        id: 'collector-2',
        name: 'Meera Iyer',
        status: 'Available',
        area: 'Barakhamba Road',
        completedTasks: 12
    },
    {
        id: 'collector-3',
        name: 'Aisha Khan',
        status: 'Available',
        area: 'Connaught Place Sector 1',
        completedTasks: 9
    }
];

export const mockAiResponses = [
    {
        wasteType: 'Plastic',
        priority: 'High',
        wasteSize: 'Medium',
        recommendation: 'Plastic waste detected. Clean within 12 hours and recycle recyclable packaging.'
    },
    {
        wasteType: 'Organic',
        priority: 'Medium',
        wasteSize: 'Large',
        recommendation: 'Organic food waste detected. Dispatch compost pickup soon to prevent odor.'
    },
    {
        wasteType: 'E-waste',
        priority: 'Critical',
        wasteSize: 'Small',
        recommendation: 'Electronic waste detected. Special handling required for batteries and circuit boards.'
    },
    {
        wasteType: 'Glass',
        priority: 'High',
        wasteSize: 'Small',
        recommendation: 'Broken glass hazard detected. Use puncture-resistant gloves and collect safely.'
    },
    {
        wasteType: 'Metal',
        priority: 'Medium',
        wasteSize: 'Medium',
        recommendation: 'Metal scrap detected. Recycle in the metal recovery stream within 24 hours.'
    },
    {
        wasteType: 'Mixed',
        priority: 'Critical',
        wasteSize: 'Large',
        recommendation: 'Large mixed waste pile detected. Send a full cleanup crew to remove all debris.'
    },
    {
        wasteType: 'Plastic',
        priority: 'Medium',
        wasteSize: 'Small',
        recommendation: 'Plastic bottles and wrappers detected. Separate recyclables and schedule a collection.'
    },
    {
        wasteType: 'Organic',
        priority: 'High',
        wasteSize: 'Medium',
        recommendation: 'Perishable waste detected. Rapid pickup needed before pests arrive.'
    },
    {
        wasteType: 'E-waste',
        priority: 'High',
        wasteSize: 'Medium',
        recommendation: 'Electronic components found. Prevent hazardous leakage with sealed containment.'
    },
    {
        wasteType: 'Glass',
        priority: 'Medium',
        wasteSize: 'Large',
        recommendation: 'Shattered glass detected across the road. Sweep up carefully and transport safely.'
    },
    {
        wasteType: 'Metal',
        priority: 'High',
        wasteSize: 'Large',
        recommendation: 'Metal waste blocking access. Dispatch a heavy recovery unit for removal.'
    },
    {
        wasteType: 'Mixed',
        priority: 'High',
        wasteSize: 'Medium',
        recommendation: 'Mixed waste reported. Separate materials and clean the area in the next shift.'
    },
    {
        wasteType: 'Plastic',
        priority: 'Critical',
        wasteSize: 'Large',
        recommendation: 'Urgent plastic waste pile detected. Schedule emergency collection immediately.'
    },
    {
        wasteType: 'Organic',
        priority: 'Low',
        wasteSize: 'Small',
        recommendation: 'Organic scraps detected. Collect with normal compost pickup.'
    },
    {
        wasteType: 'Glass',
        priority: 'Critical',
        wasteSize: 'Medium',
        recommendation: 'Hazardous broken glass detected. Protect workers and clear the scene right away.'
    }
];

export const initialReports = [
    {
        id: 'CMP-1001',
        title: 'Overflowing plastic bags near market',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
        location: {
            lat: 28.6139,
            lng: 77.2090,
            address: 'Inner Circle Road, Connaught Place'
        },
        wasteType: 'Plastic',
        wasteSize: 'Medium',
        priority: 'High',
        recommendation: 'Plastic waste detected. Clean within 12 hours and recycle recyclable packaging.',
        status: 'Assigned',
        statusLabel: 'Assigned to Rohan Patel',
        assignedCollectorId: 'collector-1',
        assignedCollectorName: 'Rohan Patel',
        reportedById: 'citizen-1',
        reportedByName: 'Sara Green',
        notes: 'Plastic bags and bottles piling up near the metro entrance.',
        timestamp: '2026-07-28T09:30:00.000Z'
    },
    {
        id: 'CMP-1002',
        title: 'E-waste dump behind office block',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
        location: {
            lat: 28.6270,
            lng: 77.2195,
            address: 'Barakhamba Road, Delhi'
        },
        wasteType: 'E-waste',
        wasteSize: 'Small',
        priority: 'Critical',
        recommendation: 'Electronic waste detected. Special handling required for batteries and circuit boards.',
        status: 'In Progress',
        statusLabel: 'Cleanup in progress',
        assignedCollectorId: 'collector-1',
        assignedCollectorName: 'Rohan Patel',
        reportedById: 'citizen-2',
        reportedByName: 'Aman Verma',
        notes: 'Discarded monitors and chargers left in the alley.',
        timestamp: '2026-07-27T14:15:00.000Z'
    },
    {
        id: 'CMP-1003',
        title: 'Organic waste pile at park entrance',
        image: 'https://images.unsplash.com/photo-1496337589254-7aa59c02d63b?auto=format&fit=crop&w=800&q=80',
        location: {
            lat: 28.6025,
            lng: 77.2010,
            address: 'Park Road, Chanakyapuri'
        },
        wasteType: 'Organic',
        wasteSize: 'Large',
        priority: 'Medium',
        recommendation: 'Organic food waste detected. Dispatch compost pickup soon to prevent odor.',
        status: 'Completed',
        statusLabel: 'Cleanup completed',
        assignedCollectorId: 'collector-2',
        assignedCollectorName: 'Meera Iyer',
        reportedById: 'citizen-1',
        reportedByName: 'Sara Green',
        notes: 'Food waste from nearby vendors blocking the sidewalk.',
        timestamp: '2026-07-26T18:45:00.000Z',
        afterImage: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 'CMP-1004',
        title: 'Broken glass bottles on footpath',
        image: 'https://images.unsplash.com/photo-1536305030010-3b2adf8aed26?auto=format&fit=crop&w=800&q=80',
        location: {
            lat: 28.6207,
            lng: 77.2114,
            address: 'Lodhi Colony, Delhi'
        },
        wasteType: 'Glass',
        wasteSize: 'Small',
        priority: 'High',
        recommendation: 'Broken glass hazard detected. Use puncture-resistant gloves and collect safely.',
        status: 'Pending',
        statusLabel: 'Awaiting assignment',
        assignedCollectorId: null,
        assignedCollectorName: null,
        reportedById: 'citizen-2',
        reportedByName: 'Aman Verma',
        notes: 'Shards of glass bottles scattered near the park entrance.',
        timestamp: '2026-07-29T11:20:00.000Z'
    },
    {
        id: 'CMP-1005',
        title: 'Mixed trash heap near bus stop',
        image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=800&q=80',
        location: {
            lat: 28.6180,
            lng: 77.2150,
            address: 'Khan Market, Delhi'
        },
        wasteType: 'Mixed',
        wasteSize: 'Large',
        priority: 'Critical',
        recommendation: 'Large mixed waste pile detected. Send a full cleanup crew to remove all debris.',
        status: 'Assigned',
        statusLabel: 'Assigned to Meera Iyer',
        assignedCollectorId: 'collector-2',
        assignedCollectorName: 'Meera Iyer',
        reportedById: 'citizen-1',
        reportedByName: 'Sara Green',
        notes: 'Overflowing garbage heap blocking the sidewalk and road.',
        timestamp: '2026-07-25T08:10:00.000Z'
    }
];

export const analyticsSummary = {
    totalReports: 24,
    pending: 6,
    assigned: 8,
    inProgress: 5,
    completed: 13,
    resolutionRate: 91,
    weeklyTrend: [
        { label: 'Mon', value: 4 },
        { label: 'Tue', value: 5 },
        { label: 'Wed', value: 3 },
        { label: 'Thu', value: 7 },
        { label: 'Fri', value: 6 },
        { label: 'Sat', value: 2 },
        { label: 'Sun', value: 4 }
    ]
};
