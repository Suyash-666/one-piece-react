// database.js
import { db, collection, addDoc, query, orderBy, limit, getDocs } from './firebase';

const rankingsCollection = collection(db, "rankings");

// Save ranking
export const saveRanking = async (data) => {
  await addDoc(rankingsCollection, {
    ...data,
    timestamp: Date.now()
  });
};

// Get top 50 rankings
export const getRankings = async () => {
  const q = query(rankingsCollection, orderBy("totalPower", "desc"), limit(50));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};
