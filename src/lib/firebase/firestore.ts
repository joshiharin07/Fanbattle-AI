import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  increment,
  getDocs,
  type Unsubscribe,
} from 'firebase/firestore';
import { db } from './config';
import type { UserProfile, Prediction, LeaderboardEntry, MatchReactions } from '@/types';

// ==================== USER SERVICES ====================

export const createUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  const userRef = doc(db, 'users', uid);
  await setDoc(userRef, {
    uid,
    xp: 0,
    level: 'Bronze',
    levelProgress: 0,
    streak: 0,
    longestStreak: 0,
    totalPredictions: 0,
    correctPredictions: 0,
    points: 0,
    createdAt: new Date().toISOString(),
    lastActiveAt: new Date().toISOString(),
    ...data,
  });
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  return snap.exists() ? (snap.data() as UserProfile) : null;
};

export const updateUserProfile = async (uid: string, data: Partial<UserProfile>) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, { ...data, lastActiveAt: new Date().toISOString() });
};

export const updateUserXP = async (uid: string, xpToAdd: number, pointsToAdd: number) => {
  const userRef = doc(db, 'users', uid);
  await updateDoc(userRef, {
    xp: increment(xpToAdd),
    points: increment(pointsToAdd),
    lastActiveAt: new Date().toISOString(),
  });
};

// ==================== PREDICTION SERVICES ====================

export const savePrediction = async (prediction: Omit<Prediction, 'id'>) => {
  const predictionsRef = collection(db, 'predictions');
  const newDocRef = doc(predictionsRef);
  await setDoc(newDocRef, { ...prediction, id: newDocRef.id });
  return newDocRef.id;
};

export const getUserPredictions = async (userId: string, matchId: string) => {
  const q = query(
    collection(db, 'predictions'),
    orderBy('timestamp', 'desc')
  );
  const snap = await getDocs(q);
  return snap.docs
    .map((d) => d.data() as Prediction)
    .filter((p) => p.userId === userId && p.matchId === matchId);
};

// ==================== LEADERBOARD SERVICES ====================

export const subscribeToLeaderboard = (
  callback: (entries: LeaderboardEntry[]) => void,
  count = 50
): Unsubscribe => {
  const q = query(
    collection(db, 'users'),
    orderBy('points', 'desc'),
    limit(count)
  );
  return onSnapshot(q, (snap) => {
    const entries: LeaderboardEntry[] = snap.docs.map((d, index) => {
      const data = d.data() as UserProfile;
      const accuracy =
        data.totalPredictions > 0
          ? Math.round((data.correctPredictions / data.totalPredictions) * 100)
          : 0;
      return {
        rank: index + 1,
        userId: data.uid,
        displayName: data.displayName || 'Anonymous Fan',
        photoURL: data.photoURL,
        points: data.points,
        xp: data.xp,
        level: data.level,
        streak: data.streak,
        correctPredictions: data.correctPredictions,
        totalPredictions: data.totalPredictions,
        accuracy,
      };
    });
    callback(entries);
  });
};

// ==================== REACTIONS SERVICES ====================

export const subscribeToReactions = (
  matchId: string,
  callback: (reactions: MatchReactions) => void
): Unsubscribe => {
  const reactionsRef = doc(db, 'fan_reactions', matchId);
  return onSnapshot(reactionsRef, (snap) => {
    if (snap.exists()) {
      callback(snap.data() as MatchReactions);
    } else {
      callback({
        matchId,
        reactions: { '🔥': 0, '💪': 0, '😱': 0, '🎉': 0, '👏': 0, '😤': 0, '🏏': 0, '🎯': 0 },
        totalReactions: 0,
      });
    }
  });
};

export const addReaction = async (matchId: string, emoji: string) => {
  const reactionsRef = doc(db, 'fan_reactions', matchId);
  await updateDoc(reactionsRef, {
    [`reactions.${emoji}`]: increment(1),
    totalReactions: increment(1),
  }).catch(async () => {
    // Document doesn't exist yet
    await setDoc(reactionsRef, {
      matchId,
      reactions: { [emoji]: 1 },
      totalReactions: 1,
    });
  });
};
