import React, { useEffect, useState } from 'react';
import { Check, CheckCircle2, Flame, Gamepad2, Play, Sparkles, Trophy, Volume2, X } from 'lucide-react';
import { MINI_GAMES, STREAK_DAYS } from '../data/mockData';
import { DailyChallengeItem, ModalType, SuperOfferTask } from '../types';
import { GoldRCoin, PurpleGemIcon, RedGiftIcon } from './Illustrations';

interface ActionModalsProps {
  activeModal: ModalType;
  onClose: () => void;
  superOffers: SuperOfferTask[];
  onCompleteSuperOffer: (id: string) => void;
  streakDays: number;
  streakClaimedToday: boolean;
  onClaimStreak: () => void;
  giftReady: boolean;
  onClaimGift: () => void;
  challenges: DailyChallengeItem[];
  onClaimChallenge: (id: string) => void;
  onAwardGameCoins: (coins: number, label: string) => void;
  onWatchAdComplete: () => void;
}

export const ActionModals: React.FC<ActionModalsProps> = ({
  activeModal,
  onClose,
  superOffers,
  onCompleteSuperOffer,
  streakDays,
  streakClaimedToday,
  onClaimStreak,
  giftReady,
  onClaimGift,
  challenges,
  onClaimChallenge,
  onAwardGameCoins,
  onWatchAdComplete,
}) => {
  const [tapScore, setTapScore] = useState(0);
  const [roundActive, setRoundActive] = useState(false);
  const [playTimeActiveId, setPlayTimeActiveId] = useState<string | null>(null);
  const [adSecondsLeft, setAdSecondsLeft] = useState(5);
  const [adCompleted, setAdCompleted] = useState(false);

  useEffect(() => {
    if (activeModal !== 'ad-reward') {
      setAdSecondsLeft(5);
      setAdCompleted(false);
      return;
    }

    setAdSecondsLeft(5);
    setAdCompleted(false);
    let remaining = 5;

    const interval = window.setInterval(() => {
      remaining -= 1;
      setAdSecondsLeft(remaining);
      if (remaining <= 0) {
        window.clearInterval(interval);
        setAdCompleted(true);
        onWatchAdComplete();
      }
    }, 1000);

    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeModal]);

  if (!activeModal) return null;

  const startTapMiniGame = () => {
    setTapScore(0);
    setRoundActive(true);
  };

  const handleTapCoin = () => {
    if (!roundActive) return;
    const next = tapScore + 1;
    setTapScore(next);
    if (next >= 8) {
      setRoundActive(false);
      onAwardGameCoins(350, 'Purple Coin Blitz Win');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[86vh] flex flex-col overflow-hidden">
        {/* Drag affordance on mobile */}
        <div className="sm:hidden w-10 h-1.5 bg-slate-200 rounded-full mx-auto mt-3" />

        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
          <h3 className="font-display text-lg font-bold text-slate-900">
            {activeModal === 'gift' && 'Mystery Gift Box'}
            {activeModal === 'super-offer' && 'Super Offers'}
            {activeModal === 'play-game' && 'Play Game Arcade'}
            {activeModal === 'daily-streak' && 'Daily Check-In Streak'}
            {activeModal === 'playtime' && 'PlayTime Rewards'}
            {activeModal === 'daily-challenge' && 'Daily Challenges'}
            {activeModal === 'ad-reward' && 'Sponsored Video Ad'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          {activeModal === 'ad-reward' && (
            <div className="space-y-4">
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-purple-950 to-indigo-950 text-white p-5 aspect-video flex flex-col justify-between">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-white/15 text-[11px] font-medium text-purple-100">
                    Sponsored Video
                  </span>
                  <div className="flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-purple-200" />
                    <span className="px-2.5 py-1 rounded-full bg-black/45 text-xs font-semibold tabular-nums">
                      {adCompleted ? 'Reward Credited' : `Reward in ${adSecondsLeft}s`}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center text-center my-auto py-3">
                  {adCompleted ? (
                    <div className="space-y-2">
                      <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-300 mx-auto flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <div className="font-display text-lg font-bold">
                        +300 Coins (₹1.00) Added!
                      </div>
                      <p className="text-xs text-purple-200">
                        Your Total Balance has been updated automatically.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div className="w-14 h-14 rounded-full bg-purple-500/30 border border-purple-300/40 mx-auto flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                      </div>
                      <div className="font-display text-base font-semibold">
                        TurboCash Rewards · Instant Payouts
                      </div>
                      <p className="text-xs text-purple-200">
                        Watching ad to earn +300 Coins (₹1.00)
                      </p>
                    </div>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full bg-amber-300 transition-all duration-1000 ease-linear"
                      style={{ width: `${((5 - adSecondsLeft) / 5) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={!adCompleted}
                className={`w-full min-h-[46px] rounded-2xl text-sm font-semibold transition flex items-center justify-center gap-2 ${
                  adCompleted
                    ? 'bg-purple-600 hover:bg-purple-700 text-white active:scale-[0.98]'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                }`}
              >
                <GoldRCoin className="w-4 h-4" />
                <span>
                  {adCompleted
                    ? 'Collect & Continue'
                    : `Please wait ${adSecondsLeft}s to earn +300 Coins...`}
                </span>
              </button>
            </div>
          )}
          {activeModal === 'gift' && (
            <div className="text-center space-y-4 py-2">
              <div className="w-20 h-20 rounded-3xl bg-rose-50 mx-auto flex items-center justify-center">
                <RedGiftIcon className="w-12 h-12" />
              </div>
              <div>
                <h4 className="font-display text-xl font-bold text-slate-900">
                  {giftReady ? 'Your Mystery Gift is Ready!' : 'Today’s Gift Claimed'}
                </h4>
                <p className="text-sm text-slate-500 mt-1">
                  {giftReady
                    ? 'Open your surprise purple gift drop to claim 500 bonus coins.'
                    : 'Come back tomorrow for your next mystery gift box.'}
                </p>
              </div>
              <button
                type="button"
                disabled={!giftReady}
                onClick={onClaimGift}
                className={`w-full min-h-[48px] rounded-2xl font-semibold text-sm flex items-center justify-center gap-2 transition ${
                  giftReady
                    ? 'bg-purple-600 hover:bg-purple-700 text-white shadow-md shadow-purple-500/20 active:scale-[0.98]'
                    : 'bg-slate-100 text-slate-400 cursor-default'
                }`}
              >
                <GoldRCoin className="w-5 h-5" />
                <span>{giftReady ? 'Unbox +500 Coins' : 'Claimed for Today'}</span>
              </button>
            </div>
          )}

          {activeModal === 'super-offer' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Complete verified partner tasks below to unlock up to 100,000 bonus coins.
              </p>
              {superOffers.map((offer) => (
                <div
                  key={offer.id}
                  className="rounded-2xl border border-slate-200 p-3.5 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-purple-700 font-medium">
                      {offer.partner} · {offer.estimatedTime}
                    </div>
                    <div className="text-sm font-semibold text-slate-900 mt-0.5">
                      {offer.title}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{offer.description}</p>
                  </div>
                  <button
                    type="button"
                    disabled={offer.completed}
                    onClick={() => onCompleteSuperOffer(offer.id)}
                    className={`min-h-[42px] px-3.5 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-1.5 transition ${
                      offer.completed
                        ? 'bg-emerald-50 text-emerald-700 cursor-default'
                        : 'bg-purple-600 hover:bg-purple-700 text-white active:scale-95'
                    }`}
                  >
                    {offer.completed ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Done</span>
                      </>
                    ) : (
                      <>
                        <GoldRCoin className="w-4 h-4" />
                        <span className="tabular-nums">
                          +{(offer.rewardCoins / 1000).toFixed(1)}k
                        </span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeModal === 'play-game' && (
            <div className="space-y-4">
              {/* Interactive Quick Tap Mini-Game */}
              <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs text-purple-200 font-medium">
                      Instant Mini-Game · +350 Coins
                    </div>
                    <h4 className="font-display text-lg font-bold mt-0.5">
                      Purple Coin Blitz
                    </h4>
                  </div>
                  <PurpleGemIcon className="w-8 h-8" />
                </div>

                {roundActive ? (
                  <div className="mt-4 text-center space-y-3">
                    <div className="text-xs text-purple-100 tabular-nums">
                      Tap the coin {8 - tapScore} more times to win!
                    </div>
                    <button
                      type="button"
                      onClick={handleTapCoin}
                      className="w-20 h-20 rounded-full bg-white/15 hover:bg-white/25 active:scale-90 transition mx-auto flex items-center justify-center ring-2 ring-white/40"
                    >
                      <GoldRCoin className="w-12 h-12" />
                    </button>
                    <div className="w-full h-2 rounded-full bg-black/25 overflow-hidden">
                      <div
                        className="h-full bg-amber-300 transition-all duration-150"
                        style={{ width: `${(tapScore / 8) * 100}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={startTapMiniGame}
                    className="mt-3 w-full min-h-[44px] rounded-xl bg-white text-purple-700 font-semibold text-sm hover:bg-purple-50 active:scale-[0.98] transition"
                  >
                    Play Round Now (+350 Coins)
                  </button>
                )}
              </div>

              {/* Other Mini-Games */}
              <div className="space-y-2.5">
                {MINI_GAMES.slice(1).map((game) => (
                  <div
                    key={game.id}
                    className="rounded-2xl border border-slate-200 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-700">
                        <Gamepad2 className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900">
                          {game.title}
                        </div>
                        <div className="text-xs text-slate-500">
                          {game.genre} · Up to {game.rewardUpTo} gems
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onAwardGameCoins(game.coinsPerWin, `${game.title} Bonus`)
                      }
                      className="min-h-[40px] px-3.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-semibold transition active:scale-95"
                    >
                      Quick Win +{game.coinsPerWin}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeModal === 'daily-streak' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between bg-amber-50 rounded-2xl p-3.5">
                <div className="flex items-center gap-2.5">
                  <Flame className="w-6 h-6 text-amber-500" />
                  <div>
                    <div className="text-sm font-bold text-slate-900 tabular-nums">
                      {streakDays}-Day Active Streak
                    </div>
                    <div className="text-xs text-slate-600">
                      Check in daily to reach the 2,500 coin Day 7 chest
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {STREAK_DAYS.map((item) => {
                  const completed = item.day <= streakDays;
                  const isToday = item.day === streakDays + 1 && !streakClaimedToday;
                  return (
                    <div
                      key={item.day}
                      className={`rounded-2xl p-2.5 text-center border ${
                        completed
                          ? 'bg-purple-600 text-white border-purple-600'
                          : isToday
                          ? 'bg-purple-50 border-purple-400 text-purple-900'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      <div className="text-[11px] font-medium">Day {item.day}</div>
                      <div className="my-1.5 flex justify-center">
                        <GoldRCoin className="w-6 h-6" />
                      </div>
                      <div className="text-xs font-bold tabular-nums">+{item.coins}</div>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                disabled={streakClaimedToday}
                onClick={onClaimStreak}
                className={`w-full min-h-[48px] rounded-2xl text-sm font-semibold transition ${
                  streakClaimedToday
                    ? 'bg-slate-100 text-slate-400 cursor-default'
                    : 'bg-purple-600 hover:bg-purple-700 text-white active:scale-[0.98]'
                }`}
              >
                {streakClaimedToday
                  ? 'Today’s Streak Claimed'
                  : `Claim Day ${Math.min(streakDays + 1, 7)} Bonus`}
              </button>
            </div>
          )}

          {activeModal === 'playtime' && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Earn coins every minute you explore featured PlayTime partner games.
              </p>
              {[
                { id: 'pt-1', title: 'Tile Pop Saga', rate: 180, tag: 'Puzzle' },
                { id: 'pt-2', title: 'Neon Drift Racer', rate: 240, tag: 'Arcade' },
                { id: 'pt-3', title: 'Merge Kingdom', rate: 320, tag: 'Strategy' },
              ].map((app) => {
                const isRunning = playTimeActiveId === app.id;
                return (
                  <div
                    key={app.id}
                    className="rounded-2xl border border-slate-200 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs text-purple-700 font-medium">{app.tag}</div>
                      <div className="text-sm font-semibold text-slate-900">{app.title}</div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        +{app.rate} coins / min
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setPlayTimeActiveId(app.id);
                        onAwardGameCoins(app.rate, `PlayTime · ${app.title}`);
                      }}
                      className="min-h-[42px] px-3.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold active:scale-95 transition flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isRunning ? 'Play +1m' : 'Play Now'}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          {activeModal === 'daily-challenge' && (
            <div className="space-y-3">
              {challenges.map((ch) => {
                const ready = ch.progress >= ch.target;
                const pct = Math.min(100, Math.round((ch.progress / ch.target) * 100));
                return (
                  <div
                    key={ch.id}
                    className="rounded-2xl border border-slate-200 p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <Trophy className="w-5 h-5 text-amber-500 shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-slate-900">
                            {ch.title}
                          </div>
                          <div className="text-xs text-slate-500 tabular-nums">
                            {Math.min(ch.progress, ch.target)} / {ch.target}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={!ready || ch.claimed}
                        onClick={() => onClaimChallenge(ch.id)}
                        className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold transition ${
                          ch.claimed
                            ? 'bg-emerald-50 text-emerald-700'
                            : ready
                            ? 'bg-purple-600 hover:bg-purple-700 text-white active:scale-95'
                            : 'bg-slate-100 text-slate-400'
                        }`}
                      >
                        {ch.claimed
                          ? 'Claimed'
                          : ready
                          ? `Claim +${ch.rewardCoins}`
                          : `+${ch.rewardCoins}`}
                      </button>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-purple-600 transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
