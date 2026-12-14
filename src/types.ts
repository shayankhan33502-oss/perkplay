export type TabId = 'redeem' | 'invite' | 'home' | 'ranking' | 'profile';

export type ModalType =
  | null
  | 'gift'
  | 'super-offer'
  | 'play-game'
  | 'daily-streak'
  | 'playtime'
  | 'daily-challenge'
  | 'ad-reward';

export interface UserProfile {
  name: string;
  email: string;
  initial: string;
  coins: number; // 300 coins = ₹ 1.00
  level: number;
  streakDays: number;
  gamesPlayed: number;
  memberSince: string;
  referralCode: string;
}

export interface PromoBannerItem {
  id: string;
  label: string;
  amount: string;
  modal: ModalType;
  gradient: string;
}

export interface SuperOfferTask {
  id: string;
  title: string;
  partner: string;
  description: string;
  rewardCoins: number;
  estimatedTime: string;
  completed: boolean;
}

export interface MiniGameItem {
  id: string;
  title: string;
  genre: string;
  rewardUpTo: string;
  coinsPerWin: number;
  accentColor: string;
}

export interface BonusTaskItem {
  id: string;
  title: string;
  subtitle: string;
  rewardCoins: number;
  actionLabel: string;
  claimed: boolean;
  category: 'daily' | 'video' | 'quiz' | 'survey';
}

export interface DailyChallengeItem {
  id: string;
  title: string;
  progress: number;
  target: number;
  rewardCoins: number;
  claimed: boolean;
}

export interface RedeemOption {
  id: string;
  title: string;
  provider: string;
  category: 'google-play' | 'imps';
  inrValue: number;
  costCoins: number;
  badgeText?: string;
}

export interface TransactionRecord {
  id: string;
  title: string;
  amountCoins: number;
  type: 'earn' | 'redeem';
  timestamp: string;
  status: 'Completed' | 'Processing' | 'Pending';
  details?: string;
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  initial: string;
  coins: number;
  gamesWon: number;
  isCurrentUser?: boolean;
}

export interface InvitedFriend {
  id: string;
  name: string;
  joinedDate: string;
  status: 'Active' | 'Pending';
  bonusEarned: number;
}
