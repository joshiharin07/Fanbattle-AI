'use client';

import { useEffect } from 'react';
import { onAuthChange } from '@/lib/firebase/auth';
import { getUserProfile, createUserProfile } from '@/lib/firebase/firestore';
import { useUserStore } from '@/lib/store/userStore';
import { useMatchStore } from '@/lib/store/matchStore';
import { LIVE_MATCH } from '@/lib/mock-data';
import type { UserProfile } from '@/types';

export function Providers({ children }: { children: React.ReactNode }) {
  const { setUser } = useUserStore();
  const { setCurrentMatch } = useMatchStore();

  // Initialize mock match data
  useEffect(() => {
    setCurrentMatch(LIVE_MATCH);
  }, [setCurrentMatch]);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthChange(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          let profile = await getUserProfile(firebaseUser.uid);
          if (!profile) {
            // Create new profile for first-time users
            await createUserProfile(firebaseUser.uid, {
              displayName: firebaseUser.displayName || 'Cricket Fan',
              email: firebaseUser.email || '',
              photoURL: firebaseUser.photoURL || undefined,
            });
            profile = await getUserProfile(firebaseUser.uid);
          }
          setUser(profile);
        } catch {
          // Firebase not configured — use mock user for demo
          const mockUser: UserProfile = {
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName || 'Cricket Fan',
            email: firebaseUser.email || '',
            photoURL: firebaseUser.photoURL || undefined,
            xp: 2450,
            level: 'Silver',
            levelProgress: 72,
            streak: 5,
            longestStreak: 8,
            totalPredictions: 47,
            correctPredictions: 32,
            points: 1850,
            rank: 24,
            createdAt: new Date().toISOString(),
            lastActiveAt: new Date().toISOString(),
          };
          setUser(mockUser);
        }
      } else {
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, [setUser]);

  return <>{children}</>;
}
