/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ActionModals } from './components/ActionModals';
import { BottomNav } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { InviteView } from './components/InviteView';
import { ProfileView } from './components/ProfileView';
import { RankingView } from './components/RankingView';
import { RedeemView } from './components/RedeemView';
import { TopBar } from './components/TopBar';
import {
  INITIAL_BONUS_TASKS,
  INITIAL_DAILY_CHALLENGES,
  INITIAL_INVITED_FRIENDS,
  INITIAL_SUPER_OFFERS,
  INITIAL_TRANSACTIONS,
  INITIAL_USER,
  STREAK_DAYS,
} from './data/mockData';
import {
  BonusTaskItem,
  DailyChallengeItem,
  InvitedFriend,
  ModalType,
  RedeemOption,
  SuperOfferTask,
  TabId,
  TransactionRecord,
  UserProfile,
} from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [bonusTasks, setBonusTasks] = useState<BonusTaskItem[]>(INITIAL_BONUS_TASKS);
  const [superOffers, setSuperOffers] = useState<SuperOfferTask[]>(INITIAL_SUPER_OFFERS);
  const [challenges, setChallenges] = useState<DailyChallengeItem[]>(
    INITIAL_DAILY_CHALLENGES
  );
  const [transactions, setTransactions] =
    useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [friends] = useState<InvitedFriend[]>(INITIAL_INVITED_FRIENDS);
  const [giftReady, setGiftReady] = useState(true);
  const [streakClaimedToday, setStreakClaimedToday] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 2600);
  };

  const creditCoins = (amount: number, title: string, incrementGame = false) => {
    setUser((prev) => {
      const nextCoins = prev.coins + amount;
      setChallenges((chs) =>
        chs.map((c) =>
          c.id === 'dc-3' ? { ...c, progress: nextCoins } : c
        )
      );
      return {
        ...prev,
        coins: nextCoins,
        gamesPlayed: incrementGame ? prev.gamesPlayed + 1 : prev.gamesPlayed,
      };
    });

    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title,
        amountCoins: amount,
        type: 'earn',
        timestamp: 'Just now',
        status: 'Completed',
      },
      ...prev,
    ]);
    showToast(`+${amount.toLocaleString()} coins added to your balance`);
  };

  const handleClaimBonusTask = (taskId: string) => {
    const task = bonusTasks.find((t) => t.id === taskId);
    if (!task || task.claimed) return;
    setBonusTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, claimed: true } : t))
    );
    creditCoins(task.rewardCoins, task.title);
  };

  const handleCompleteSuperOffer = (offerId: string) => {
    const offer = superOffers.find((o) => o.id === offerId);
    if (!offer || offer.completed) return;
    setSuperOffers((prev) =>
      prev.map((o) => (o.id === offerId ? { ...o, completed: true } : o))
    );
    creditCoins(offer.rewardCoins, `Super Offer · ${offer.title}`);
  };

  const handleClaimGift = () => {
    if (!giftReady) return;
    setGiftReady(false);
    creditCoins(500, 'Mystery Gift Box');
    setActiveModal(null);
  };

  const handleClaimStreak = () => {
    if (streakClaimedToday) return;
    const nextDay = Math.min(user.streakDays + 1, 7);
    const reward = STREAK_DAYS.find((d) => d.day === nextDay)?.coins ?? 500;
    setStreakClaimedToday(true);
    setUser((prev) => ({ ...prev, streakDays: nextDay }));
    creditCoins(reward, `Daily Streak Day ${nextDay}`);
  };

  const handleClaimChallenge = (id: string) => {
    const ch = challenges.find((c) => c.id === id);
    if (!ch || ch.claimed || ch.progress < ch.target) return;
    setChallenges((prev) =>
      prev.map((c) => (c.id === id ? { ...c, claimed: true } : c))
    );
    creditCoins(ch.rewardCoins, `Challenge · ${ch.title}`);
  };

  const handleRedeem = (option: RedeemOption, payoutDetails: string) => {
    if (user.coins < option.costCoins) {
      showToast('Not enough coins yet');
      return;
    }
    setUser((prev) => ({ ...prev, coins: prev.coins - option.costCoins }));
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        title: `${option.title} · ₹${option.inrValue}`,
        amountCoins: -option.costCoins,
        type: 'redeem',
        timestamp: 'Just now',
        status: 'Pending',
        details: payoutDetails,
      },
      ...prev,
    ]);
    showToast(`Withdrawal submitted for ₹${option.inrValue} ${option.title}`);
  };

  const handleUpdateName = (newName: string) => {
    setUser((prev) => ({
      ...prev,
      name: newName,
      initial: newName.charAt(0).toUpperCase(),
    }));
    showToast('Display name updated');
  };

  return (
    <div className="min-h-screen bg-[#FAFAFD] text-slate-900 flex flex-col">
      <TopBar
        user={user}
        giftReady={giftReady}
        onSelectTab={setActiveTab}
        onOpenGift={() => setActiveModal('gift')}
      />

      <main className="flex-1 w-full max-w-5xl mx-auto px-3.5 sm:px-6 pt-3 pb-24">
        {activeTab === 'home' && (
          <HomeView
            bonusTasks={bonusTasks}
            onOpenModal={setActiveModal}
            onSelectTab={setActiveTab}
            onClaimBonusTask={handleClaimBonusTask}
          />
        )}

        {activeTab === 'redeem' && (
          <RedeemView
            coins={user.coins}
            userEmail={user.email}
            transactions={transactions}
            onRedeem={handleRedeem}
          />
        )}

        {activeTab === 'invite' && (
          <InviteView
            referralCode={user.referralCode}
            friends={friends}
            onRemindFriend={() => showToast('Reminder notification sent')}
            onCopySuccess={showToast}
          />
        )}

        {activeTab === 'ranking' && <RankingView user={user} />}

        {activeTab === 'profile' && (
          <ProfileView
            user={user}
            transactions={transactions}
            onUpdateName={handleUpdateName}
          />
        )}
      </main>

      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      <ActionModals
        activeModal={activeModal}
        onClose={() => setActiveModal(null)}
        superOffers={superOffers}
        onCompleteSuperOffer={handleCompleteSuperOffer}
        streakDays={user.streakDays}
        streakClaimedToday={streakClaimedToday}
        onClaimStreak={handleClaimStreak}
        giftReady={giftReady}
        onClaimGift={handleClaimGift}
        challenges={challenges}
        onClaimChallenge={handleClaimChallenge}
        onAwardGameCoins={(coins, label) => creditCoins(coins, label, true)}
        onWatchAdComplete={() => creditCoins(300, 'Watch Ad Reward (₹1.00)')}
      />

      {/* Non-blocking Toast Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-slate-900 text-white text-xs font-medium shadow-lg whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
