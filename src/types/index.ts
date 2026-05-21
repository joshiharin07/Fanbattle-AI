// ============================================================
// FanBattle AI — Central TypeScript Types
// ============================================================

// --- Match Types ---
export type MatchStatus = 'upcoming' | 'live' | 'completed';
export type BallResult = '0' | '1' | '2' | '3' | '4' | '6' | 'W' | 'WD' | 'NB';

export interface Team {
  id: string;
  name: string;
  shortName: string;
  color: string;
  secondaryColor: string;
  logo?: string;
  city: string;
}

export interface BallEvent {
  over: number;
  ball: number;
  runs: number;
  result: BallResult;
  batsman: string;
  bowler: string;
  commentary: string;
  isWicket: boolean;
  isBoundary: boolean;
  isSix: boolean;
}

export interface Innings {
  battingTeam: string;
  runs: number;
  wickets: number;
  overs: number;
  balls: number;
  extras: number;
  runRate: number;
  balls_timeline: BallEvent[];
  batsmen: BatsmanScore[];
  bowlers: BowlerScore[];
}

export interface BatsmanScore {
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  isOut: boolean;
  dismissal?: string;
  isStriker?: boolean;
}

export interface BowlerScore {
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
  isBowling?: boolean;
}

export interface Match {
  id: string;
  title: string;
  venue: string;
  city: string;
  date: string;
  status: MatchStatus;
  team1: Team;
  team2: Team;
  innings1?: Innings;
  innings2?: Innings;
  currentInnings: 1 | 2;
  tossWinner?: string;
  tossDecision?: 'bat' | 'field';
  result?: string;
  targetRuns?: number;
}

// --- User Types ---
export type UserLevel = 'Bronze' | 'Silver' | 'Gold' | 'Platinum' | 'Diamond';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  xp: number;
  level: UserLevel;
  levelProgress: number; // 0-100
  streak: number;
  longestStreak: number;
  totalPredictions: number;
  correctPredictions: number;
  points: number;
  rank?: number;
  createdAt: string;
  lastActiveAt: string;
}

// --- Prediction Types ---
export type PredictionType = 'next_ball' | 'wicket' | 'match_winner' | 'top_scorer';

export interface Prediction {
  id: string;
  userId: string;
  matchId: string;
  type: PredictionType;
  prediction: string;
  actualOutcome?: string;
  isCorrect?: boolean;
  pointsEarned: number;
  xpEarned: number;
  timestamp: string;
  over?: number;
  ball?: number;
}

export interface PredictionOption {
  value: string;
  label: string;
  odds?: number;
  points: number;
}

// --- Leaderboard Types ---
export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  photoURL?: string;
  points: number;
  xp: number;
  level: UserLevel;
  streak: number;
  correctPredictions: number;
  totalPredictions: number;
  accuracy: number;
}

// --- AI Insights Types ---
export interface AIInsight {
  id: string;
  matchId: string;
  type: 'momentum' | 'player_analysis' | 'match_narrative' | 'prediction_hint';
  title: string;
  content: string;
  confidence: number; // 0-100
  generatedAt: string;
  relevantPlayer?: string;
  team?: string;
}

// --- Fan Reactions Types ---
export type ReactionEmoji = '🔥' | '💪' | '😱' | '🎉' | '👏' | '😤' | '🏏' | '🎯';

export interface FanReaction {
  emoji: ReactionEmoji;
  count: number;
  label: string;
}

export interface MatchReactions {
  matchId: string;
  reactions: Record<ReactionEmoji, number>;
  totalReactions: number;
}

// --- Store Types ---
export interface MatchStore {
  currentMatch: Match | null;
  matches: Match[];
  isLoading: boolean;
  setCurrentMatch: (match: Match) => void;
  setMatches: (matches: Match[]) => void;
  setLoading: (loading: boolean) => void;
  updateScore: (innings: 1 | 2, runs: number, wickets: number, overs: number, balls: number) => void;
}

export interface UserStore {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: UserProfile | null) => void;
  addXP: (amount: number) => void;
  addPoints: (amount: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
}

export interface PredictionStore {
  predictions: Prediction[];
  activePrediction: PredictionType | null;
  isSubmitting: boolean;
  setPredictions: (predictions: Prediction[]) => void;
  addPrediction: (prediction: Prediction) => void;
  setActivePrediction: (type: PredictionType | null) => void;
  setSubmitting: (submitting: boolean) => void;
}

// --- Level Config ---
export const LEVEL_CONFIG: Record<UserLevel, { minXP: number; maxXP: number; color: string; emoji: string }> = {
  Bronze: { minXP: 0, maxXP: 1000, color: '#CD7F32', emoji: '🥉' },
  Silver: { minXP: 1000, maxXP: 3000, color: '#C0C0C0', emoji: '🥈' },
  Gold: { minXP: 3000, maxXP: 7000, color: '#FFD700', emoji: '🥇' },
  Platinum: { minXP: 7000, maxXP: 15000, color: '#E5E4E2', emoji: '💎' },
  Diamond: { minXP: 15000, maxXP: Infinity, color: '#B9F2FF', emoji: '💠' },
};

// --- Points Config ---
export const POINTS_CONFIG = {
  next_ball: { correct: 50, xp: 20, label: 'Next Ball' },
  wicket: { correct: 100, xp: 40, label: 'Wicket Prediction' },
  match_winner: { correct: 200, xp: 75, label: 'Match Winner' },
  top_scorer: { correct: 150, xp: 60, label: 'Top Scorer' },
} as const;

export const STREAK_MULTIPLIERS = [1, 1.1, 1.2, 1.5, 2.0, 2.5, 3.0];
