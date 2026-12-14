import React, { useState } from 'react';
import { Bell, ChevronDown, Edit3, Flame, Gamepad2, ShieldCheck, Volume2 } from 'lucide-react';
import { TransactionRecord, UserProfile } from '../types';
import { GoldRCoin } from './Illustrations';

interface ProfileViewProps {
  user: UserProfile;
  transactions: TransactionRecord[];
  onUpdateName: (newName: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  transactions,
  onUpdateName,
}) => {
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(user.name);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftName.trim();
    if (trimmed) {
      onUpdateName(trimmed);
    }
    setEditingName(false);
  };

  const faqs = [
    {
      q: 'How are coins converted into ₹ balance?',
      a: 'Every 300 coins equals ₹ 1.00. Your Total Balance updates immediately whenever you earn or redeem coins.',
    },
    {
      q: 'How long do Google Play and IMPS redemptions take?',
      a: 'IMPS bank transfers are processed quickly, while Google Play (IN) redeem codes appear in your redemption history within 1–2 minutes.',
    },
    {
      q: 'How do Daily Streaks work?',
      a: 'Check in from the Home screen once every 24 hours to advance your streak and unlock the Day 7 bonus chest.',
    },
  ];

  return (
    <div className="space-y-5 pb-4">
      {/* User Identity Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-14 h-14 rounded-2xl bg-[#7B1FA2] text-white font-display font-bold text-2xl flex items-center justify-center shrink-0">
              {user.initial}
            </div>
            <div className="min-w-0">
              {editingName ? (
                <form onSubmit={handleSaveName} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    maxLength={32}
                    className="px-2.5 py-1.5 text-sm font-semibold rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500 w-40 sm:w-48"
                    autoFocus
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-purple-600 text-white text-xs font-semibold"
                  >
                    Save
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-lg font-bold text-slate-900 truncate">
                    {user.name}
                  </h2>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftName(user.name);
                      setEditingName(true);
                    }}
                    aria-label="Edit display name"
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-purple-700 transition"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                </div>
              )}
              <div className="text-xs text-slate-500 truncate mt-0.5">
                {user.email}
              </div>
              <div className="text-xs text-purple-700 font-medium mt-1">
                Level {user.level} Explorer · Member since {user.memberSince}
              </div>
            </div>
          </div>
        </div>

        {/* Stat Strip */}
        <div className="grid grid-cols-3 gap-2.5 mt-5 pt-4 border-t border-slate-100">
          <div className="text-center">
            <div className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <GoldRCoin className="w-3.5 h-3.5" />
              <span>Coins</span>
            </div>
            <div className="font-display text-lg font-bold text-slate-900 tabular-nums mt-0.5">
              {user.coins.toLocaleString()}
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>Streak</span>
            </div>
            <div className="font-display text-lg font-bold text-slate-900 tabular-nums mt-0.5">
              {user.streakDays} Days
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-slate-500 flex items-center justify-center gap-1">
              <Gamepad2 className="w-3.5 h-3.5 text-purple-600" />
              <span>Games</span>
            </div>
            <div className="font-display text-lg font-bold text-slate-900 tabular-nums mt-0.5">
              {user.gamesPlayed}
            </div>
          </div>
        </div>
      </section>

      {/* Preferences */}
      <section className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <Volume2 className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Game Sound Effects
              </div>
              <div className="text-xs text-slate-500">
                Play audio cues when claiming coin rewards
              </div>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={soundEnabled}
            onClick={() => setSoundEnabled((s) => !s)}
            className={`w-12 h-7 rounded-full p-1 transition-colors ${
              soundEnabled ? 'bg-purple-600' : 'bg-slate-200'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                soundEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Daily Streak Reminders
              </div>
              <div className="text-xs text-slate-500">
                Notify before daily streak resets
              </div>
            </div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={remindersEnabled}
            onClick={() => setRemindersEnabled((r) => !r)}
            className={`w-12 h-7 rounded-full p-1 transition-colors ${
              remindersEnabled ? 'bg-purple-600' : 'bg-slate-200'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform ${
                remindersEnabled ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-900">
                Account Verification
              </div>
              <div className="text-xs text-slate-500">
                Email verified · Instant UPI payouts enabled
              </div>
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-700">Verified</span>
        </div>
      </section>

      {/* Activity Summary */}
      <section className="space-y-2.5">
        <h3 className="font-display text-base font-semibold text-slate-900">
          Latest Wallet History
        </h3>
        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
          {transactions.slice(0, 4).map((tx) => (
            <div
              key={tx.id}
              className="px-4 py-3 flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-sm font-medium text-slate-900 truncate">
                  {tx.title}
                </div>
                <div className="text-xs text-slate-500">{tx.timestamp}</div>
              </div>
              <div
                className={`text-xs font-bold tabular-nums shrink-0 ${
                  tx.type === 'earn' ? 'text-emerald-600' : 'text-slate-900'
                }`}
              >
                {tx.amountCoins > 0 ? `+${tx.amountCoins}` : tx.amountCoins} coins
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="space-y-2.5">
        <h3 className="font-display text-base font-semibold text-slate-900">
          Help & FAQ
        </h3>
        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-sm font-semibold text-slate-900"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-4 pb-3.5 text-xs text-slate-600 leading-relaxed">
                    {faq.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
