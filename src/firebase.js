// Firebase configuration helper with fallback store support
import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, onSnapshot, query, orderBy } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Default dynamic configuration container
let firebaseApp = null;
let db = null;
let storage = null;

const getStoredConfig = () => {
  try {
    const saved = localStorage.getItem('ecoclean_firebase_config');
    return saved ? JSON.parse(saved) : null;
  } catch (e) {
    return null;
  }
};

export const initFirebase = (config) => {
  try {
    const activeConfig = config || getStoredConfig();
    if (activeConfig && activeConfig.apiKey && activeConfig.projectId) {
      if (!getApps().length) {
        firebaseApp = initializeApp(activeConfig);
      } else {
        firebaseApp = getApps()[0];
      }
      db = getFirestore(firebaseApp);
      storage = getStorage(firebaseApp);
      console.log("Firebase initialized successfully with project:", activeConfig.projectId);
      return { firebaseApp, db, storage, isLive: true };
    }
  } catch (err) {
    console.warn("Firebase initialization warning (using local persistent store):", err);
  }
  return { firebaseApp: null, db: null, storage: null, isLive: false };
};

export const getFirebaseServices = () => {
  if (!db) {
    initFirebase();
  }
  return { db, storage, isLive: !!db };
};

export const subscribeToReports = (onUpdate) => {
  const { db, isLive } = getFirebaseServices();
  if (!isLive) return () => { };

  const complaintsRef = collection(db, 'complaints');
  const q = query(complaintsRef, orderBy('timestamp', 'desc'));
  const unsubscribe = onSnapshot(q, (snapshot) => {
    const reports = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        location: {
          ...data.location,
          lat: Number(data.location?.lat) || 0,
          lng: Number(data.location?.lng) || 0
        }
      };
    });
    onUpdate(reports);
  }, (err) => {
    console.warn('Firebase reports subscription error:', err);
  });

  return unsubscribe;
};

export const saveReportToFirestore = async (report) => {
  const { db, isLive } = getFirebaseServices();
  if (!isLive) return null;

  try {
    const reportRef = doc(db, 'complaints', report.id);
    await setDoc(reportRef, report, { merge: true });
    return report;
  } catch (err) {
    console.warn('Failed to save report to Firestore:', err);
    return null;
  }
};
