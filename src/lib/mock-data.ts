import type { Match, LeaderboardEntry } from '@/types';

// ============================================================
// MOCK IPL DATA — Used for demo/development
// ============================================================

export const MOCK_TEAMS = {
  MI: {
    id: 'MI',
    name: 'Mumbai Indians',
    shortName: 'MI',
    color: '#005DA0',
    secondaryColor: '#D4AF37',
    city: 'Mumbai',
  },
  CSK: {
    id: 'CSK',
    name: 'Chennai Super Kings',
    shortName: 'CSK',
    color: '#FDB913',
    secondaryColor: '#00B4D8',
    city: 'Chennai',
  },
  RCB: {
    id: 'RCB',
    name: 'Royal Challengers Bengaluru',
    shortName: 'RCB',
    color: '#EC1C24',
    secondaryColor: '#000000',
    city: 'Bengaluru',
  },
  KKR: {
    id: 'KKR',
    name: 'Kolkata Knight Riders',
    shortName: 'KKR',
    color: '#3A225D',
    secondaryColor: '#B3A123',
    city: 'Kolkata',
  },
  DC: {
    id: 'DC',
    name: 'Delhi Capitals',
    shortName: 'DC',
    color: '#17479E',
    secondaryColor: '#EF1C25',
    city: 'Delhi',
  },
  SRH: {
    id: 'SRH',
    name: 'Sunrisers Hyderabad',
    shortName: 'SRH',
    color: '#FF822A',
    secondaryColor: '#000000',
    city: 'Hyderabad',
  },
  PBKS: {
    id: 'PBKS',
    name: 'Punjab Kings',
    shortName: 'PBKS',
    color: '#ED1B24',
    secondaryColor: '#A7A9AC',
    city: 'Mohali',
  },
  RR: {
    id: 'RR',
    name: 'Rajasthan Royals',
    shortName: 'RR',
    color: '#254AA5',
    secondaryColor: '#E8607A',
    city: 'Jaipur',
  },
};

export const LIVE_MATCH: Match = {
  id: 'match-001',
  title: 'MI vs CSK — Match 24, IPL 2025',
  venue: 'Wankhede Stadium',
  city: 'Mumbai',
  date: new Date().toISOString(),
  status: 'live',
  team1: MOCK_TEAMS.MI,
  team2: MOCK_TEAMS.CSK,
  currentInnings: 2,
  tossWinner: 'Mumbai Indians',
  tossDecision: 'bat',
  targetRuns: 186,
  innings1: {
    battingTeam: 'MI',
    runs: 185,
    wickets: 6,
    overs: 20,
    balls: 0,
    extras: 12,
    runRate: 9.25,
    balls_timeline: [],
    batsmen: [
      { name: 'Rohit Sharma', runs: 72, balls: 48, fours: 8, sixes: 3, strikeRate: 150, isOut: true, dismissal: 'c Dhoni b Jadeja' },
      { name: 'Ishan Kishan', runs: 45, balls: 32, fours: 4, sixes: 2, strikeRate: 140.6, isOut: true, dismissal: 'b Chahar' },
      { name: 'Suryakumar Yadav', runs: 38, balls: 22, fours: 3, sixes: 2, strikeRate: 172.7, isOut: false },
      { name: 'Hardik Pandya', runs: 22, balls: 14, fours: 1, sixes: 2, strikeRate: 157.1, isOut: false },
    ],
    bowlers: [
      { name: 'Deepak Chahar', overs: 4, maidens: 0, runs: 32, wickets: 2, economy: 8.0 },
      { name: 'Ravindra Jadeja', overs: 4, maidens: 0, runs: 28, wickets: 2, economy: 7.0 },
      { name: 'MS Dhoni', overs: 0, maidens: 0, runs: 0, wickets: 0, economy: 0 },
    ],
  },
  innings2: {
    battingTeam: 'CSK',
    runs: 142,
    wickets: 4,
    overs: 16,
    balls: 3,
    extras: 8,
    runRate: 8.88,
    balls_timeline: [
      { over: 16, ball: 1, runs: 1, result: '1', batsman: 'MS Dhoni', bowler: 'Bumrah', commentary: 'Driven to mid-on for a single', isWicket: false, isBoundary: false, isSix: false },
      { over: 16, ball: 2, runs: 6, result: '6', batsman: 'MS Dhoni', bowler: 'Bumrah', commentary: 'Magnificent helicopter shot! SIX!', isWicket: false, isBoundary: false, isSix: true },
      { over: 16, ball: 3, runs: 0, result: '0', batsman: 'Jadeja', bowler: 'Bumrah', commentary: 'Dot ball, tight yorker', isWicket: false, isBoundary: false, isSix: false },
    ],
    batsmen: [
      { name: 'MS Dhoni', runs: 48, balls: 28, fours: 2, sixes: 4, strikeRate: 171.4, isOut: false, isStriker: true },
      { name: 'Ravindra Jadeja', runs: 24, balls: 18, fours: 2, sixes: 1, strikeRate: 133.3, isOut: false },
      { name: 'Faf du Plessis', runs: 38, balls: 27, fours: 4, sixes: 1, strikeRate: 140.7, isOut: true, dismissal: 'c Rohit b Bumrah' },
    ],
    bowlers: [
      { name: 'Jasprit Bumrah', overs: 3, maidens: 0, runs: 24, wickets: 2, economy: 8.0, isBowling: true },
      { name: 'Hardik Pandya', overs: 3, maidens: 0, runs: 30, wickets: 1, economy: 10.0 },
      { name: 'Krunal Pandya', overs: 4, maidens: 0, runs: 35, wickets: 1, economy: 8.75 },
    ],
  },
};

export const UPCOMING_MATCHES: Match[] = [
  {
    id: 'match-002',
    title: 'RCB vs KKR — Match 25',
    venue: 'M. Chinnaswamy Stadium',
    city: 'Bengaluru',
    date: new Date(Date.now() + 86400000).toISOString(),
    status: 'upcoming',
    team1: MOCK_TEAMS.RCB,
    team2: MOCK_TEAMS.KKR,
    currentInnings: 1,
  },
  {
    id: 'match-003',
    title: 'DC vs SRH — Match 26',
    venue: 'Arun Jaitley Stadium',
    city: 'Delhi',
    date: new Date(Date.now() + 172800000).toISOString(),
    status: 'upcoming',
    team1: MOCK_TEAMS.DC,
    team2: MOCK_TEAMS.SRH,
    currentInnings: 1,
  },
];

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, userId: 'u1', displayName: 'CricketKing99', points: 4850, xp: 12400, level: 'Platinum', streak: 12, correctPredictions: 97, totalPredictions: 120, accuracy: 81 },
  { rank: 2, userId: 'u2', displayName: 'SixMachineVirat', points: 4200, xp: 10800, level: 'Gold', streak: 8, correctPredictions: 84, totalPredictions: 110, accuracy: 76 },
  { rank: 3, userId: 'u3', displayName: 'DhoniCapt', points: 3900, xp: 9600, level: 'Gold', streak: 15, correctPredictions: 78, totalPredictions: 105, accuracy: 74 },
  { rank: 4, userId: 'u4', displayName: 'IPLProphet', points: 3500, xp: 8200, level: 'Gold', streak: 6, correctPredictions: 70, totalPredictions: 95, accuracy: 73 },
  { rank: 5, userId: 'u5', displayName: 'BumrahFan47', points: 3100, xp: 7400, level: 'Gold', streak: 4, correctPredictions: 62, totalPredictions: 88, accuracy: 70 },
  { rank: 6, userId: 'u6', displayName: 'WankheedeMagic', points: 2800, xp: 6100, level: 'Silver', streak: 3, correctPredictions: 56, totalPredictions: 82, accuracy: 68 },
  { rank: 7, userId: 'u7', displayName: 'SuryakumarFan', points: 2400, xp: 5200, level: 'Silver', streak: 5, correctPredictions: 48, totalPredictions: 75, accuracy: 64 },
  { rank: 8, userId: 'u8', displayName: 'CricketNerd2025', points: 2100, xp: 4500, level: 'Silver', streak: 2, correctPredictions: 42, totalPredictions: 68, accuracy: 61 },
  { rank: 9, userId: 'u9', displayName: 'RohitSharmaG', points: 1800, xp: 3800, level: 'Silver', streak: 1, correctPredictions: 36, totalPredictions: 60, accuracy: 60 },
  { rank: 10, userId: 'u10', displayName: 'IPLLegend', points: 1500, xp: 3200, level: 'Bronze', streak: 0, correctPredictions: 30, totalPredictions: 55, accuracy: 54 },
];

export const MOCK_AI_INSIGHTS = [
  {
    id: 'ai-1',
    matchId: 'match-001',
    type: 'momentum' as const,
    title: '🔥 CSK Momentum Alert',
    content: 'MS Dhoni is on absolute fire! 48 runs off just 28 balls with a strike rate of 171. He\'s hit 4 sixes in the last 3 overs. CSK need 44 runs from 22 balls — Dhoni\'s helicopters could seal this!',
    confidence: 78,
    generatedAt: new Date().toISOString(),
    relevantPlayer: 'MS Dhoni',
    team: 'CSK',
  },
  {
    id: 'ai-2',
    matchId: 'match-001',
    type: 'player_analysis' as const,
    title: '📊 Bumrah vs Dhoni — Battle of Giants',
    content: 'Jasprit Bumrah averages just 18 runs conceded when bowling to Dhoni historically. But Dhoni has a 156 strike rate against Bumrah in death overs. This final over battle could decide the match!',
    confidence: 85,
    generatedAt: new Date().toISOString(),
    relevantPlayer: 'Jasprit Bumrah',
    team: 'MI',
  },
  {
    id: 'ai-3',
    matchId: 'match-001',
    type: 'match_narrative' as const,
    title: '🎯 Match Narrative',
    content: 'What a dramatic finish brewing at Wankhede! MI posted a competitive 185/6 on the back of Rohit\'s 72. CSK, needing 186, are in a run chase thriller. With 44 needed off 22, Dhoni holds the key. The crowd is electric!',
    confidence: 92,
    generatedAt: new Date().toISOString(),
  },
];

export const BALL_HISTORY = [
  { result: '1' as const, over: 15, ball: 1 },
  { result: '4' as const, over: 15, ball: 2 },
  { result: '0' as const, over: 15, ball: 3 },
  { result: '6' as const, over: 15, ball: 4 },
  { result: '1' as const, over: 15, ball: 5 },
  { result: 'W' as const, over: 15, ball: 6 },
  { result: '1' as const, over: 16, ball: 1 },
  { result: '6' as const, over: 16, ball: 2 },
  { result: '0' as const, over: 16, ball: 3 },
];

export const IPL_PLAYERS_MI = [
  'Rohit Sharma', 'Ishan Kishan', 'Suryakumar Yadav', 'Hardik Pandya',
  'Kieron Pollard', 'Jasprit Bumrah', 'Krunal Pandya', 'Tilak Varma',
];

export const IPL_PLAYERS_CSK = [
  'MS Dhoni', 'Faf du Plessis', 'Ravindra Jadeja', 'Deepak Chahar',
  'Ambati Rayudu', 'Ruturaj Gaikwad', 'Dwayne Bravo', 'Moeen Ali',
];
