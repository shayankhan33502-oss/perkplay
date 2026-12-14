import {
  BonusTaskItem,
  DailyChallengeItem,
  InvitedFriend,
  LeaderboardEntry,
  MiniGameItem,
  PromoBannerItem,
  RedeemOption,
  SuperOfferTask,
  TransactionRecord,
  UserProfile,
} from '../types';

export const INITIAL_USER: UserProfile = {
  name: 'Shayan Khan',
  email: 'shayankhan33502@gmail.com',
  initial: 'S',
  coins: 597, // ₹ 1.99 at 300 Coins = ₹ 1.00
  level: 12,
  streakDays: 4,
  gamesPlayed: 38,
  memberSince: 'Jan 2026',
  referralCode: 'SHAYAN757',
};

export const PROMO_BANNERS: PromoBannerItem[] = [
  {
    id: 'promo-1',
    label: 'Get coin Upto',
    amount: '∞',
    modal: 'super-offer',
    gradient: 'from-[#A855F7] via-[#8B5CF6] to-[#7C3AED]',
  },
  {
    id: 'promo-2',
    label: 'Get coin Upto',
    amount: '100K',
    modal: 'play-game',
    gradient: 'from-[#7C3AED] via-[#7E22CE] to-[#6B21A8]',
  },
  {
    id: 'promo-3',
    label: 'Daily Bonus Upto',
    amount: '50K',
    modal: 'daily-streak',
    gradient: 'from-[#9333EA] via-[#8B5CF6] to-[#6D28D9]',
  },
];

export const INITIAL_SUPER_OFFERS: SuperOfferTask[] = [
  {
    id: 'so-1',
    title: 'FinFlow Wallet Setup',
    partner: 'FinFlow Pay',
    description: 'Create a free digital wallet and verify your mobile number.',
    rewardCoins: 25000,
    estimatedTime: '3 min',
    completed: false,
  },
  {
    id: 'so-2',
    title: 'StreamBox Trial Pass',
    partner: 'StreamBox HD',
    description: 'Activate a 7-day free entertainment pass and watch 1 trailer.',
    rewardCoins: 18500,
    estimatedTime: '2 min',
    completed: false,
  },
  {
    id: 'so-3',
    title: 'QuickCart First Order',
    partner: 'QuickCart',
    description: 'Browse 3 featured categories and save an item to your wishlist.',
    rewardCoins: 12000,
    estimatedTime: '1 min',
    completed: false,
  },
  {
    id: 'so-4',
    title: 'CloudVault Backup',
    partner: 'CloudVault',
    description: 'Sign in and enable 5GB free encrypted photo backup.',
    rewardCoins: 44500,
    estimatedTime: '4 min',
    completed: false,
  },
];

export const MINI_GAMES: MiniGameItem[] = [
  {
    id: 'mg-tap',
    title: 'Purple Coin Blitz',
    genre: 'Reflex Tap',
    rewardUpTo: '99k',
    coinsPerWin: 350,
    accentColor: '#7C3AED',
  },
  {
    id: 'mg-spin',
    title: 'Lucky Vault Spin',
    genre: 'Wheel Bonus',
    rewardUpTo: '50k',
    coinsPerWin: 500,
    accentColor: '#9333EA',
  },
  {
    id: 'mg-match',
    title: 'Gem Tile Flip',
    genre: 'Memory Puzzle',
    rewardUpTo: '25k',
    coinsPerWin: 450,
    accentColor: '#6D28D9',
  },
];

export const INITIAL_BONUS_TASKS: BonusTaskItem[] = [
  {
    id: 'bt-1',
    title: 'Morning Check-In Bonus',
    subtitle: 'Tap to claim your daily login coin drop',
    rewardCoins: 150,
    actionLabel: 'Claim',
    claimed: false,
    category: 'daily',
  },
  {
    id: 'bt-2',
    title: 'Watch Featured Spotlight',
    subtitle: '15-second partner preview · Instant credit',
    rewardCoins: 250,
    actionLabel: 'Watch',
    claimed: false,
    category: 'video',
  },
  {
    id: 'bt-3',
    title: 'Daily Tech Trivia',
    subtitle: 'Answer 1 quick question to unlock bonus coins',
    rewardCoins: 400,
    actionLabel: 'Answer',
    claimed: false,
    category: 'quiz',
  },
  {
    id: 'bt-4',
    title: 'Rate Your Experience',
    subtitle: 'Share quick feedback on new PlayTime games',
    rewardCoins: 300,
    actionLabel: 'Review',
    claimed: false,
    category: 'survey',
  },
];

export const INITIAL_DAILY_CHALLENGES: DailyChallengeItem[] = [
  {
    id: 'dc-1',
    title: 'Play 2 Arcade Rounds',
    progress: 2,
    target: 2,
    rewardCoins: 500,
    claimed: false,
  },
  {
    id: 'dc-2',
    title: 'Claim 1 Bonus Point Task',
    progress: 1,
    target: 1,
    rewardCoins: 350,
    claimed: false,
  },
  {
    id: 'dc-3',
    title: 'Reach 1,500 Total Coins',
    progress: 597,
    target: 1500,
    rewardCoins: 600,
    claimed: false,
  },
];

export const REDEEM_OPTIONS: RedeemOption[] = [
  {
    id: 'gp-15',
    title: 'Google Play (IN)',
    provider: 'Google Play',
    category: 'google-play',
    inrValue: 15,
    costCoins: 4500,
  },
  {
    id: 'gp-30',
    title: 'Google Play (IN)',
    provider: 'Google Play',
    category: 'google-play',
    inrValue: 30,
    costCoins: 9000,
  },
  {
    id: 'gp-50',
    title: 'Google Play (IN)',
    provider: 'Google Play',
    category: 'google-play',
    inrValue: 50,
    costCoins: 15000,
  },
  {
    id: 'gp-15-special',
    title: 'Google Play (IN)',
    provider: 'Google Play',
    category: 'google-play',
    inrValue: 15,
    costCoins: 5000,
    badgeText: 'Special Offer',
  },
  {
    id: 'imps-25',
    title: 'IMPS Bank Transfer',
    provider: 'IMPS',
    category: 'imps',
    inrValue: 25,
    costCoins: 7500,
  },
  {
    id: 'imps-50',
    title: 'IMPS Bank Transfer',
    provider: 'IMPS',
    category: 'imps',
    inrValue: 50,
    costCoins: 15000,
  },
  {
    id: 'imps-100',
    title: 'IMPS Bank Transfer',
    provider: 'IMPS',
    category: 'imps',
    inrValue: 100,
    costCoins: 30000,
  },
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-1',
    title: 'Daily Streak Day 4',
    amountCoins: 300,
    type: 'earn',
    timestamp: 'Today, 11:20 AM',
    status: 'Completed',
  },
  {
    id: 'tx-2',
    title: 'Google Play (IN) · ₹15',
    amountCoins: -4500,
    type: 'redeem',
    timestamp: 'Dec 12, 6:10 PM',
    status: 'Completed',
  },
  {
    id: 'tx-3',
    title: 'IMPS Bank Transfer · ₹25',
    amountCoins: -7500,
    type: 'redeem',
    timestamp: 'Dec 11, 4:15 PM',
    status: 'Completed',
  },
  {
    id: 'tx-4',
    title: 'Referral Bonus · Aarav',
    amountCoins: 1500,
    type: 'earn',
    timestamp: 'Dec 10, 2:00 PM',
    status: 'Completed',
  },
];

export const LEADERBOARD_DATA: Record<'daily' | 'weekly' | 'alltime', LeaderboardEntry[]> = {
  daily: [
    { id: 'lb-1', rank: 1, name: 'Ananya Verma', initial: 'A', coins: 18450, gamesWon: 24 },
    { id: 'lb-2', rank: 2, name: 'Rohan Kulkarni', initial: 'R', coins: 14920, gamesWon: 19 },
    { id: 'lb-3', rank: 3, name: 'Kabir Malhotra', initial: 'K', coins: 12100, gamesWon: 16 },
    { id: 'lb-4', rank: 4, name: 'Zoya Siddiqui', initial: 'Z', coins: 9640, gamesWon: 13 },
    { id: 'lb-5', rank: 5, name: 'Vikram Joshi', initial: 'V', coins: 7420, gamesWon: 11 },
    { id: 'lb-6', rank: 6, name: 'Meera Nair', initial: 'M', coins: 5890, gamesWon: 9 },
  ],
  weekly: [
    { id: 'lb-w1', rank: 1, name: 'Rohan Kulkarni', initial: 'R', coins: 98400, gamesWon: 112 },
    { id: 'lb-w2', rank: 2, name: 'Ananya Verma', initial: 'A', coins: 87250, gamesWon: 98 },
    { id: 'lb-w3', rank: 3, name: 'Devansh Patel', initial: 'D', coins: 76500, gamesWon: 89 },
    { id: 'lb-w4', rank: 4, name: 'Zoya Siddiqui', initial: 'Z', coins: 64100, gamesWon: 74 },
    { id: 'lb-w5', rank: 5, name: 'Kabir Malhotra', initial: 'K', coins: 53800, gamesWon: 61 },
    { id: 'lb-w6', rank: 6, name: 'Ishaan Gupta', initial: 'I', coins: 42900, gamesWon: 49 },
  ],
  alltime: [
    { id: 'lb-a1', rank: 1, name: 'Devansh Patel', initial: 'D', coins: 1420500, gamesWon: 1420 },
    { id: 'lb-a2', rank: 2, name: 'Ananya Verma', initial: 'A', coins: 1285900, gamesWon: 1290 },
    { id: 'lb-a3', rank: 3, name: 'Rohan Kulkarni', initial: 'R', coins: 1104200, gamesWon: 1105 },
    { id: 'lb-a4', rank: 4, name: 'Meera Nair', initial: 'M', coins: 942800, gamesWon: 930 },
    { id: 'lb-a5', rank: 5, name: 'Kabir Malhotra', initial: 'K', coins: 815400, gamesWon: 812 },
    { id: 'lb-a6', rank: 6, name: 'Zoya Siddiqui', initial: 'Z', coins: 734100, gamesWon: 740 },
  ],
};

export const INITIAL_INVITED_FRIENDS: InvitedFriend[] = [
  { id: 'fr-1', name: 'Aarav Sharma', joinedDate: 'Dec 10', status: 'Active', bonusEarned: 2500 },
  { id: 'fr-2', name: 'Priya Deshmukh', joinedDate: 'Dec 08', status: 'Active', bonusEarned: 2500 },
  { id: 'fr-3', name: 'Farhan Sheikh', joinedDate: 'Dec 05', status: 'Pending', bonusEarned: 0 },
  { id: 'fr-4', name: 'Neha Kapoor', joinedDate: 'Dec 02', status: 'Active', bonusEarned: 2500 },
];

export const STREAK_DAYS = [
  { day: 1, coins: 150 },
  { day: 2, coins: 250 },
  { day: 3, coins: 350 },
  { day: 4, coins: 500 },
  { day: 5, coins: 750 },
  { day: 6, coins: 1000 },
  { day: 7, coins: 2500 },
];
