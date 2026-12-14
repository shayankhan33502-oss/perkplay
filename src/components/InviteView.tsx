import React, { useState } from 'react';
import { Bell, Check, Copy, Share2, UserPlus, Users } from 'lucide-react';
import { InvitedFriend } from '../types';
import { GoldRCoin, InviteGiftIcon } from './Illustrations';

interface InviteViewProps {
  referralCode: string;
  friends: InvitedFriend[];
  onRemindFriend: (id: string) => void;
  onCopySuccess: (message: string) => void;
}

export const InviteView: React.FC<InviteViewProps> = ({
  referralCode,
  friends,
  onRemindFriend,
  onCopySuccess,
}) => {
  const [copied, setCopied] = useState(false);
  const [remindedIds, setRemindedIds] = useState<string[]>([]);

  const totalEarned = friends.reduce((sum, f) => sum + f.bonusEarned, 0);
  const activeCount = friends.filter((f) => f.status === 'Active').length;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
    } catch {
      // Clipboard API fallback ignored if restricted
    }
    setCopied(true);
    onCopySuccess(`Referral code ${referralCode} copied`);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleShareInvite = async () => {
    const shareText = `Join me on PerkPlay and earn instant rewards! Use my invite code ${referralCode} for a 2,500 coin welcome bonus.`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join PerkPlay Rewards',
          text: shareText,
        });
        return;
      } catch {
        // User dismissed native share sheet
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // ignore
    }
    onCopySuccess('Invite message copied to clipboard');
  };

  const handleRemind = (id: string) => {
    setRemindedIds((prev) => [...prev, id]);
    onRemindFriend(id);
  };

  return (
    <div className="space-y-5 pb-4">
      {/* Purple Invite Hero */}
      <section className="rounded-3xl bg-gradient-to-br from-[#9333EA] via-[#7C3AED] to-[#6D28D9] p-5 text-white shadow-md shadow-purple-500/20">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-xs text-purple-100 font-medium">
              Referral Program · 10% Lifetime Bonus
            </div>
            <h2 className="font-display text-2xl font-bold leading-tight">
              Invite Friends, Earn Up to 10M Coins
            </h2>
            <p className="text-xs sm:text-sm text-purple-100 max-w-md">
              Share your code below. Both you and your friend receive 2,500 coins on their first game!
            </p>
          </div>
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <InviteGiftIcon className="w-12 h-12" />
          </div>
        </div>

        {/* Code Box + Actions */}
        <div className="mt-4 bg-white/15 backdrop-blur-xs rounded-2xl p-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div>
            <div className="text-[11px] text-purple-100">Your Referral Code</div>
            <div className="font-display text-lg font-bold tracking-wider">
              {referralCode}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyCode}
              className="flex-1 sm:flex-initial min-h-[42px] px-4 rounded-xl bg-white text-purple-700 font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-purple-50 active:scale-95 transition"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied' : 'Copy Code'}</span>
            </button>
            <button
              type="button"
              onClick={handleShareInvite}
              className="flex-1 sm:flex-initial min-h-[42px] px-4 rounded-xl bg-black/25 hover:bg-black/35 text-white font-semibold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Link</span>
            </button>
          </div>
        </div>
      </section>

      {/* Referral Stats */}
      <section className="grid grid-cols-3 gap-2.5 sm:gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-center">
          <div className="text-xs text-slate-500">Invited</div>
          <div className="font-display text-xl font-bold text-slate-900 tabular-nums mt-0.5">
            {friends.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-center">
          <div className="text-xs text-slate-500">Active</div>
          <div className="font-display text-xl font-bold text-purple-700 tabular-nums mt-0.5">
            {activeCount}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3.5 text-center">
          <div className="text-xs text-slate-500">Earned</div>
          <div className="font-display text-xl font-bold text-slate-900 tabular-nums mt-0.5 flex items-center justify-center gap-1">
            <GoldRCoin className="w-4 h-4" />
            <span>{totalEarned.toLocaleString()}</span>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
        <h3 className="font-display text-base font-semibold text-slate-900">
          How It Works
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { step: '01', title: 'Share Code', desc: 'Send your invite link to friends' },
            { step: '02', title: 'Friend Joins', desc: 'They sign up and play 1 round' },
            { step: '03', title: 'Earn Together', desc: 'Get 2,500 coins + 10% share' },
          ].map((item) => (
            <div key={item.step} className="rounded-xl bg-[#F8F7FC] p-3">
              <div className="text-xs font-bold text-purple-700">{item.step}.</div>
              <div className="text-sm font-semibold text-slate-900 mt-0.5">
                {item.title}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Friends List */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-base font-semibold text-slate-900 flex items-center gap-2">
            <Users className="w-4 h-4 text-purple-600" />
            <span>Invited Friends</span>
          </h3>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100">
          {friends.map((friend) => {
            const isReminded = remindedIds.includes(friend.id);
            return (
              <div
                key={friend.id}
                className="p-3.5 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 font-semibold text-sm flex items-center justify-center shrink-0">
                    {friend.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {friend.name}
                    </div>
                    <div className="text-xs text-slate-500">
                      Joined {friend.joinedDate} · {friend.status}
                    </div>
                  </div>
                </div>

                {friend.status === 'Active' ? (
                  <div className="text-xs font-bold text-emerald-600 tabular-nums flex items-center gap-1 shrink-0">
                    <GoldRCoin className="w-4 h-4" />
                    <span>+{friend.bonusEarned.toLocaleString()}</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={isReminded}
                    onClick={() => handleRemind(friend.id)}
                    className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1 shrink-0 transition ${
                      isReminded
                        ? 'bg-slate-100 text-slate-400 cursor-default'
                        : 'bg-purple-50 hover:bg-purple-100 text-purple-700'
                    }`}
                  >
                    {isReminded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Reminded</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-3.5 h-3.5" />
                        <span>Remind</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            );
          })}
          {friends.length === 0 && (
            <div className="p-6 text-center text-sm text-slate-500 flex flex-col items-center gap-2">
              <UserPlus className="w-6 h-6 text-slate-400" />
              <span>No invited friends yet. Share your code above!</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
