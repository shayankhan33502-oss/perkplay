import React, { useState } from 'react';
import { Crown, Trophy } from 'lucide-react';
import { LEADERBOARD_DATA } from '../data/mockData';
import { UserProfile } from '../types';
import { GoldRCoin } from './Illustrations';

interface RankingViewProps {
  user: UserProfile;
}

export const RankingView: React.FC<RankingViewProps> = ({ user }) => {
  const [period, setPeriod] = useState<'daily' | 'weekly' | 'alltime'>('daily');
  const entries = LEADERBOARD_DATA[period];
  const topThree = [entries[1], entries[0], entries[2]]; // 2nd, 1st, 3rd podium order

  const userRankEstimate = period === 'daily' ? 14 : period === 'weekly' ? 28 : 42;

  return (
    <div className="space-y-5 pb-4">
      {/* Header + Period Toggle */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h2 className="font-display text-lg font-bold text-slate-900">
            Player Ranking
          </h2>
          <p className="text-xs text-slate-500">
            Top coin earners win weekly bonus chests
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl">
          {(
            [
              { id: 'daily', label: 'Daily' },
              { id: 'weekly', label: 'Weekly' },
              { id: 'alltime', label: 'All-Time' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setPeriod(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                period === tab.id
                  ? 'bg-white text-purple-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <section className="rounded-3xl bg-gradient-to-b from-purple-50 to-white border border-purple-100 p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-2.5 items-end pt-3">
          {topThree.map((entry) => {
            const isFirst = entry.rank === 1;
            return (
              <div
                key={entry.id}
                className={`flex flex-col items-center text-center rounded-2xl p-3 ${
                  isFirst
                    ? 'bg-gradient-to-b from-[#9333EA] to-[#7C3AED] text-white shadow-lg shadow-purple-500/20 pb-4 -mt-3'
                    : 'bg-white border border-slate-200/80 text-slate-900'
                }`}
              >
                {isFirst && (
                  <Crown className="w-5 h-5 text-amber-300 mb-1" />
                )}
                <div
                  className={`w-11 h-11 rounded-2xl font-display font-bold text-base flex items-center justify-center ${
                    isFirst
                      ? 'bg-white text-purple-700'
                      : 'bg-purple-100 text-purple-700'
                  }`}
                >
                  {entry.initial}
                </div>
                <div className="text-xs font-semibold mt-2 truncate w-full">
                  {entry.name.split(' ')[0]}
                </div>
                <div
                  className={`text-[11px] font-bold tabular-nums mt-0.5 flex items-center gap-1 ${
                    isFirst ? 'text-amber-200' : 'text-purple-700'
                  }`}
                >
                  <GoldRCoin className="w-3.5 h-3.5" />
                  <span>{entry.coins.toLocaleString()}</span>
                </div>
                <div
                  className={`mt-1.5 text-[11px] font-bold ${
                    isFirst ? 'text-purple-100' : 'text-slate-400'
                  }`}
                >
                  #{entry.rank}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Your Standing Card */}
      <section className="rounded-2xl bg-purple-600 text-white p-3.5 flex items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-white/20 font-display font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
            #{userRankEstimate}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold truncate">
              {user.name} (You)
            </div>
            <div className="text-xs text-purple-100 tabular-nums">
              {user.gamesPlayed} games won · Level {user.level}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5 font-bold text-sm tabular-nums shrink-0">
          <GoldRCoin className="w-4 h-4" />
          <span>{user.coins.toLocaleString()}</span>
        </div>
      </section>

      {/* Leaderboard List */}
      <section className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
        {entries.slice(3).map((entry) => (
          <div
            key={entry.id}
            className="p-3.5 flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-6 text-center text-xs font-bold text-slate-400 tabular-nums">
                {entry.rank}
              </span>
              <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 font-semibold text-sm flex items-center justify-center shrink-0">
                {entry.initial}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 truncate">
                  {entry.name}
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  {entry.gamesWon} games won
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm font-bold text-slate-900 tabular-nums shrink-0">
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              <span>{entry.coins.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
