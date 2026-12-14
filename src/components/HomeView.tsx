import React from 'react';
import { Check, ChevronRight, HelpCircle, PlayCircle, Sparkles, Star, Tv } from 'lucide-react';
import { PROMO_BANNERS } from '../data/mockData';
import { BonusTaskItem, ModalType, TabId } from '../types';
import {
  DailyChallengePodiumIcon,
  DailyStreakArt,
  GoldRCoin,
  InviteGiftIcon,
  PlayGameTilesArt,
  PlayTimeBadgeIcon,
  PurpleGemIcon,
  SuperOfferCoinsArt,
} from './Illustrations';

interface HomeViewProps {
  bonusTasks: BonusTaskItem[];
  onOpenModal: (modal: ModalType) => void;
  onSelectTab: (tab: TabId) => void;
  onClaimBonusTask: (taskId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  bonusTasks,
  onOpenModal,
  onSelectTab,
  onClaimBonusTask,
}) => {
  const getTaskIcon = (category: BonusTaskItem['category']) => {
    switch (category) {
      case 'daily':
        return <Sparkles className="w-5 h-5 text-purple-600" />;
      case 'video':
        return <Tv className="w-5 h-5 text-purple-600" />;
      case 'quiz':
        return <HelpCircle className="w-5 h-5 text-purple-600" />;
      case 'survey':
        return <Star className="w-5 h-5 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-5 pb-4">
      {/* 1. Purple Coin Promo Banners */}
      <section aria-label="Coin Promotions">
        <div className="flex gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar snap-x md:grid md:grid-cols-3">
          {PROMO_BANNERS.map((banner) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => onOpenModal(banner.modal)}
              className={`min-w-[232px] sm:min-w-[260px] md:min-w-0 snap-start rounded-2xl bg-gradient-to-r ${banner.gradient} px-3.5 py-2.5 text-white flex items-center justify-between gap-2 shadow-sm hover:brightness-105 active:scale-[0.99] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500`}
            >
              <span className="text-[13px] sm:text-sm font-medium whitespace-nowrap">
                {banner.label}
              </span>
              <span className="bg-black/30 rounded-full px-2.5 py-1 flex items-center gap-1.5 shrink-0">
                <GoldRCoin className="w-4 h-4" />
                <span className="text-xs sm:text-[13px] font-bold tabular-nums leading-none">
                  {banner.amount}
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Native Ad Placeholder Box + Watch Ad (+300 Coins) Button */}
      <section aria-label="Sponsored Native Ad Slot" className="space-y-2.5">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-3 sm:p-4 shadow-2xs">
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center justify-center px-1.5 h-4 rounded bg-slate-100 text-[10px] font-medium text-slate-400">
              Ad
            </span>
            <span className="text-[11px] font-medium text-slate-400">
              Sponsored
            </span>
          </div>

          <div className="flex gap-3 items-stretch">
            {/* Left Media Box */}
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl ad-skeleton-shimmer shrink-0" />

            {/* Right Wireframe Content */}
            <div className="flex-1 flex flex-col justify-between py-0.5 min-w-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-md bg-slate-100 shrink-0" />
                <div className="h-4 flex-1 rounded bg-slate-200/80" />
              </div>

              <div className="space-y-1.5 my-2 hidden sm:block">
                <div className="h-2.5 w-3/4 rounded bg-slate-100" />
                <div className="h-2.5 w-1/2 rounded bg-slate-100" />
              </div>

              <div className="h-9 w-full rounded-lg ad-skeleton-shimmer flex items-center justify-center">
                <span className="text-[11px] font-medium text-slate-400">
                  Native Ad Preview
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Watch Ad (+300 Coins) CTA */}
        <button
          type="button"
          onClick={() => onOpenModal('ad-reward')}
          className="w-full min-h-[46px] rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] hover:brightness-105 active:scale-[0.99] text-white px-4 py-2.5 flex items-center justify-between gap-3 shadow-sm shadow-purple-500/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        >
          <span className="flex items-center gap-2 font-semibold text-sm">
            <PlayCircle className="w-5 h-5 shrink-0" />
            <span>Watch Ad (+300 Coins)</span>
          </span>
          <span className="bg-black/25 rounded-full px-2.5 py-1 flex items-center gap-1 text-xs font-bold tabular-nums shrink-0">
            <GoldRCoin className="w-3.5 h-3.5" />
            <span>₹1.00</span>
          </span>
        </button>
      </section>

      {/* 3. Horizontal Scrollable Feature Cards ('Super Offer', 'Play Game!', 'Daily Streak') */}
      <section aria-label="Featured Ways to Earn">
        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x pb-1 md:grid md:grid-cols-3">
          {/* Card 1: Super Offer */}
          <button
            type="button"
            onClick={() => onOpenModal('super-offer')}
            className="min-w-[166px] sm:min-w-[190px] md:min-w-0 h-[168px] snap-start rounded-3xl bg-gradient-to-br from-[#FEF9C3] via-[#FDE68A] to-[#FACC15]/75 p-4 relative overflow-hidden flex flex-col justify-between text-left shadow-xs hover:shadow-md active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <SuperOfferCoinsArt className="w-28 h-28 absolute -right-2 -bottom-2 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-display font-bold text-[19px] leading-[1.15] text-slate-900">
                Super
                <br />
                Offer
              </h2>
            </div>
            <div className="relative z-10">
              <div className="text-[11px] font-medium text-slate-700 mb-1">
                Up to
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white/85 backdrop-blur-xs rounded-full pl-1 pr-2.5 py-0.5 shadow-2xs">
                <GoldRCoin className="w-4 h-4 shrink-0" />
                <span className="text-[13px] font-extrabold text-slate-900 tabular-nums">
                  100k
                </span>
              </div>
            </div>
          </button>

          {/* Card 2: Play Game! */}
          <button
            type="button"
            onClick={() => onOpenModal('play-game')}
            className="min-w-[166px] sm:min-w-[190px] md:min-w-0 h-[168px] snap-start rounded-3xl bg-gradient-to-br from-[#F5F3FF] via-[#EDE9FE] to-[#DDD6FE] p-4 relative overflow-hidden flex flex-col justify-between text-left shadow-xs hover:shadow-md active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <PlayGameTilesArt className="w-28 h-28 absolute -right-2 bottom-0 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-display font-bold text-[19px] leading-[1.15] text-slate-900">
                Play
                <br />
                Game!
              </h2>
            </div>
            <div className="relative z-10">
              <div className="text-[11px] font-medium text-slate-700 mb-1">
                Up to
              </div>
              <div className="inline-flex items-center gap-1.5 bg-purple-200/85 backdrop-blur-xs rounded-full pl-1 pr-2.5 py-0.5 shadow-2xs">
                <PurpleGemIcon className="w-4 h-4 shrink-0" />
                <span className="text-[13px] font-extrabold text-purple-950 tabular-nums">
                  99k
                </span>
              </div>
            </div>
          </button>

          {/* Card 3: Daily Streak */}
          <button
            type="button"
            onClick={() => onOpenModal('daily-streak')}
            className="min-w-[166px] sm:min-w-[190px] md:min-w-0 h-[168px] snap-start rounded-3xl bg-gradient-to-br from-[#FEF9C3] via-[#FEF08A] to-[#FDE047]/80 p-4 relative overflow-hidden flex flex-col justify-between text-left shadow-xs hover:shadow-md active:scale-[0.98] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <DailyStreakArt className="w-24 h-24 absolute -right-1 bottom-1 pointer-events-none" />
            <div className="relative z-10">
              <h2 className="font-display font-bold text-[19px] leading-[1.15] text-slate-900">
                Daily
                <br />
                Streak
              </h2>
            </div>
            <div className="relative z-10">
              <div className="text-[11px] font-medium text-slate-700 mb-1">
                Up to
              </div>
              <div className="inline-flex items-center gap-1.5 bg-white/85 backdrop-blur-xs rounded-full pl-1 pr-2.5 py-0.5 shadow-2xs">
                <GoldRCoin className="w-4 h-4 shrink-0" />
                <span className="text-[13px] font-extrabold text-slate-900 tabular-nums">
                  10k
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 4. 'Special For You!' 3-Card Grid */}
      <section aria-labelledby="special-heading">
        <h2
          id="special-heading"
          className="font-display text-[17px] sm:text-lg font-semibold text-slate-900 mb-2.5"
        >
          Special For You!
        </h2>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => onSelectTab('invite')}
            className="min-h-[64px] rounded-2xl bg-[#F8F7FC] hover:bg-purple-50 border border-purple-100/70 p-2 sm:p-3 flex items-center gap-1.5 sm:gap-2.5 text-left active:scale-[0.98] transition min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <InviteGiftIcon className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] sm:text-xs font-semibold text-slate-900 truncate">
                Invite Friends
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[10px] sm:text-[11px] text-slate-500">Upto</span>
                <GoldRCoin className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold text-slate-800 tabular-nums">
                  10M
                </span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('playtime')}
            className="min-h-[64px] rounded-2xl bg-[#F8F7FC] hover:bg-purple-50 border border-purple-100/70 p-2 sm:p-3 flex items-center gap-1.5 sm:gap-2.5 text-left active:scale-[0.98] transition min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <PlayTimeBadgeIcon className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] sm:text-xs font-semibold text-slate-900 truncate">
                PlayTime
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[10px] sm:text-[11px] text-slate-500">Upto</span>
                <GoldRCoin className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold text-slate-800 tabular-nums">
                  1M
                </span>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenModal('daily-challenge')}
            className="min-h-[64px] rounded-2xl bg-[#F8F7FC] hover:bg-purple-50 border border-purple-100/70 p-2 sm:p-3 flex items-center gap-1.5 sm:gap-2.5 text-left active:scale-[0.98] transition min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          >
            <DailyChallengePodiumIcon className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-[11px] sm:text-xs font-semibold text-slate-900 truncate">
                Daily Challenge
              </div>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[10px] sm:text-[11px] text-slate-500">Upto</span>
                <GoldRCoin className="w-3.5 h-3.5 shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold text-slate-800 tabular-nums">
                  150k
                </span>
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 5. 'Bonus Points' Section */}
      <section aria-labelledby="bonus-heading">
        <div className="flex items-center justify-between mb-2.5">
          <h2
            id="bonus-heading"
            className="font-display text-[17px] sm:text-lg font-semibold text-slate-900"
          >
            Bonus Points
          </h2>
          <span className="text-xs font-medium text-purple-700 tabular-nums">
            {bonusTasks.filter((t) => !t.claimed).length} available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-3">
          {bonusTasks.map((task) => (
            <div
              key={task.id}
              className="rounded-2xl border border-slate-200/85 bg-white p-3.5 flex items-center justify-between gap-3 shadow-2xs"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
                  {getTaskIcon(task.category)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">
                    {task.title}
                  </div>
                  <div className="text-xs text-slate-500 truncate mt-0.5">
                    {task.subtitle}
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={task.claimed}
                onClick={() => onClaimBonusTask(task.id)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 shrink-0 transition whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  task.claimed
                    ? 'bg-slate-100 text-slate-400 cursor-default'
                    : 'bg-purple-600 hover:bg-purple-700 text-white active:scale-95 shadow-xs'
                }`}
              >
                {task.claimed ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Claimed</span>
                  </>
                ) : (
                  <>
                    <GoldRCoin className="w-3.5 h-3.5" />
                    <span className="tabular-nums">+{task.rewardCoins}</span>
                    <ChevronRight className="w-3.5 h-3.5 -mr-1" />
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
