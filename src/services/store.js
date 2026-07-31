/**
 * Central State Store & Realtime Sync Engine for EcoClean AI
 */
import { autoAssignCollector } from './smartAssign';

// Sample realistic demo garbage images (using clean data URLs and unsplash waste imagery)
const DEMO_GARBAGE_IMAGES = {
  plastic: 'https://images.unsplash.com/photo-1621451537084-482c73073a0f?auto=format&fit=crop&w=600&q=80',
  organic: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80',
  ewaste: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=600&q=80',
  glass: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80',
  mixed: 'https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=600&q=80',
  cleaned: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80'
};

const SEED_COLLECTORS = [
  {
    id: 'col-1',
    name: 'Marcus Vance',
    phone: '+1 (555) 234-8901',
    status: 'Available',
    currentLocation: { lat: 28.6139, lng: 77.2090, area: 'Connaught Place Sector 1' },
    completedTasks: 42,
    rating: 4.9
  },
  {
    id: 'col-2',
    name: 'Priya Sharma',
    phone: '+1 (555) 876-5432',
    status: 'On Task',
    currentLocation: { lat: 28.6250, lng: 77.2180, area: 'Barakhamba Road' },
    completedTasks: 38,
    rating: 4.8
  },
  {
    id: 'col-3',
    name: 'Alex Rivera',
    phone: '+1 (555) 901-2345',
    status: 'Available',
    currentLocation: { lat: 28.6012, lng: 77.1990, area: 'Chanakyapuri Green Belt' },
    completedTasks: 55,
    rating: 5.0
  }
];

const SEED_COMPLAINTS = [
  {
    id: 'CMP-1001',
    image: DEMO_GARBAGE_IMAGES.plastic,
    afterImage: null,
    location: {
      lat: 28.6145,
      lng: 77.2098,
      address: 'Block A, Inner Circle, Connaught Place',
      landmark: 'Near Metro Gate 3'
    },
    wasteType: 'Plastic',
    wasteSize: 'Medium',
    priority: 'High',
    status: 'Pending',
    assignedCollectorId: null,
    assignedCollectorName: null,
    duplicateCount: 1,
    aiSuggestions: 'Large plastic bottle heap blocking pedestrian pathway. Standard recycling bin pickup recommended within 6 hours.',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    reportedBy: 'Rahul Verma (Citizen)',
    reportedById: 'usr-1'
  },
  {
    id: 'CMP-1002',
    image: DEMO_GARBAGE_IMAGES.ewaste,
    afterImage: null,
    location: {
      lat: 28.6270,
      lng: 77.2195,
      address: 'Tech Park Avenue, Barakhamba Road',
      landmark: 'Behind Building 4'
    },
    wasteType: 'E-waste',
    wasteSize: 'Small',
    priority: 'Critical',
    status: 'Assigned',
    assignedCollectorId: 'col-2',
    assignedCollectorName: 'Priya Sharma',
    duplicateCount: 2,
    aiSuggestions: 'Discarded computer monitors and batteries. Hazardous e-waste protocol & sealed bin required!',
    timestamp: new Date(Date.now() - 3600000 * 5).toISOString(),
    reportedBy: 'Ananya Roy (Citizen)',
    reportedById: 'usr-2'
  },
  {
    id: 'CMP-1003',
    image: DEMO_GARBAGE_IMAGES.organic,
    afterImage: DEMO_GARBAGE_IMAGES.cleaned,
    location: {
      lat: 28.6025,
      lng: 77.2010,
      address: 'Central Market Lane, Chanakyapuri',
      landmark: 'Opposite Community Hall'
    },
    wasteType: 'Organic',
    wasteSize: 'Large',
    priority: 'Medium',
    status: 'Completed',
    assignedCollectorId: 'col-3',
    assignedCollectorName: 'Alex Rivera',
    duplicateCount: 1,
    aiSuggestions: 'Perishable market food waste. Cleaned and composted successfully.',
    timestamp: new Date(Date.now() - 3600000 * 24).toISOString(),
    reportedBy: 'Karan Mehta (Citizen)',
    reportedById: 'usr-3'
  }
];

const SEED_LEADERBOARD = [
  { rank: 1, name: 'Aarav Patel', points: 650, badge: '🏆 Eco Legend', reports: 13 },
  { rank: 2, name: 'Rahul Verma (You)', points: 420, badge: '🌿 Green Hero', reports: 8 },
  { rank: 3, name: 'Sneha Gupta', points: 380, badge: '🌱 Eco Warrior', reports: 7 },
  { rank: 4, name: 'Vikram Singh', points: 290, badge: '🌱 Eco Warrior', reports: 5 },
  { rank: 5, name: 'Deepika Rao', points: 210, badge: '☘️ Green Citizen', reports: 4 }
];

class Store {
  constructor() {
    this.complaints = this.load('ecoclean_complaints', SEED_COMPLAINTS);
    this.collectors = this.load('ecoclean_collectors', SEED_COLLECTORS);
    this.leaderboard = this.load('ecoclean_leaderboard', SEED_LEADERBOARD);
    this.userPoints = this.load('ecoclean_user_points', 420);
    this.listeners = [];
  }

  load(key, fallback) {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  save() {
    try {
      localStorage.setItem('ecoclean_complaints', JSON.stringify(this.complaints));
      localStorage.setItem('ecoclean_collectors', JSON.stringify(this.collectors));
      localStorage.setItem('ecoclean_leaderboard', JSON.stringify(this.leaderboard));
      localStorage.setItem('ecoclean_user_points', JSON.stringify(this.userPoints));
    } catch (e) {
      console.warn("Storage save warning:", e);
    }
    this.notify();
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(l => l(this.getState()));
  }

  getState() {
    return {
      complaints: [...this.complaints],
      collectors: [...this.collectors],
      leaderboard: [...this.leaderboard],
      userPoints: this.userPoints
    };
  }

  addComplaint(newComplaint) {
    const id = `CMP-${Math.floor(1000 + Math.random() * 9000)}`;
    const complaint = {
      id,
      timestamp: new Date().toISOString(),
      status: 'Pending',
      assignedCollectorId: null,
      assignedCollectorName: null,
      duplicateCount: 1,
      afterImage: null,
      reportedBy: 'Rahul Verma (You)',
      reportedById: 'usr-2',
      ...newComplaint
    };

    // Auto-assign smart check
    const bestCol = autoAssignCollector(complaint, this.collectors, this.complaints);
    if (bestCol) {
      complaint.assignedCollectorId = bestCol.id;
      complaint.assignedCollectorName = bestCol.name;
      complaint.status = 'Assigned';
    }

    this.complaints.unshift(complaint);
    this.userPoints += 50; // Award 50 points per report

    // Update user rank in leaderboard
    const userRank = this.leaderboard.find(u => u.name.includes('(You)'));
    if (userRank) {
      userRank.points = this.userPoints;
      userRank.reports += 1;
    }

    this.save();
    return complaint;
  }

  mergeDuplicate(existingId) {
    const item = this.complaints.find(c => c.id === existingId);
    if (item) {
      item.duplicateCount = (item.duplicateCount || 1) + 1;
      if (item.priority === 'Low') item.priority = 'Medium';
      else if (item.priority === 'Medium') item.priority = 'High';
      else if (item.priority === 'High') item.priority = 'Critical';
      
      this.userPoints += 25; // Award bonus for duplicate report verification
      this.save();
      return item;
    }
    return null;
  }

  updateComplaintStatus(id, newStatus, afterImage = null) {
    const target = this.complaints.find(c => c.id === id);
    if (target) {
      target.status = newStatus;
      if (afterImage) target.afterImage = afterImage;
      target.updatedAt = new Date().toISOString();

      if (newStatus === 'Completed' && target.assignedCollectorId) {
        const col = this.collectors.find(c => c.id === target.assignedCollectorId);
        if (col) {
          col.completedTasks += 1;
          col.status = 'Available';
        }
      }
      this.save();
    }
  }

  assignCollectorToComplaint(complaintId, collectorId) {
    const complaint = this.complaints.find(c => c.id === complaintId);
    const collector = this.collectors.find(c => c.id === collectorId);
    if (complaint && collector) {
      complaint.assignedCollectorId = collector.id;
      complaint.assignedCollectorName = collector.name;
      complaint.status = 'Assigned';
      collector.status = 'On Task';
      this.save();
    }
  }

  autoAssignAllPending() {
    let count = 0;
    this.complaints.forEach(complaint => {
      if (complaint.status === 'Pending') {
        const bestCol = autoAssignCollector(complaint, this.collectors, this.complaints);
        if (bestCol) {
          complaint.assignedCollectorId = bestCol.id;
          complaint.assignedCollectorName = bestCol.name;
          complaint.status = 'Assigned';
          count++;
        }
      }
    });
    if (count > 0) this.save();
    return count;
  }
}

export const store = new Store();
