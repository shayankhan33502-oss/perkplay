import React from 'react';
import { TabId, UserProfile } from '../types';
import { RedGiftIcon, WalletCashIcon } from './Illustrations';

interface TopBarProps {
  user: UserProfile;
  giftReady: boolean;
  onSelectTab: (tab: TabId) => void;
  onOpenGift: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  user,
  giftReady,
  onSelectTab,
  onOpenGift,
}) => {
  const inrBalance = (user.coins / 300).toFixed(2);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 h-[58px] flex items-center justify-between gap-2.5">
        {/* Left: User Avatar & Identity */}
        <button
          type="button"
          onClick={() => onSelectTab('profile')}
          className="flex items-center gap-2.5 min-w-0 text-left group rounded-xl py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
          aria-label="Open Profile"
        >
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#7B1FA2] text-white font-display font-semibold text-lg flex items-center justify-center shrink-0 shadow-xs group-hover:bg-[#6A1B9A] transition-colors">
            {user.initial}
          </div>
          <div className="min-w-0">
            <div className="text-[14px] sm:text-[15px] font-semibold text-slate-900 truncate leading-tight">
              {user.name}
            </div>
            <div className="text-[11px] sm:text-xs text-slate-500 truncate max-w-[115px] sm:max-w-[210px] leading-tight mt-0.5">
              {user.email}
            </div>
          </div>
        </button>

        {/* Right: Total Balance Card & Mystery Gift Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectTab('redeem')}
            className="h-10 sm:h-11 px-2.5 sm:px-3.5 rounded-2xl border border-slate-200/90 bg-white hover:border-purple-300 hover:bg-purple-50/40 active:scale-[0.98] transition flex items-center gap-2 shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            aria-label="View Total Balance and Redeem"
          >
            <WalletCashIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />
            <div className="text-left">
              <div className="text-[10px] sm:text-[11px] text-slate-500 leading-none whitespace-nowrap">
                Total Balance
              </div>
              <div className="text-[13px] sm:text-sm font-bold text-slate-900 tabular-nums leading-tight mt-0.5 whitespace-nowrap">
                ₹ {inrBalance}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenGift}
            className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-2xl border border-slate-200/90 bg-white hover:border-rose-200 hover:bg-rose-50/60 active:scale-95 transition flex items-center justify-center shadow-2xs shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            aria-label="Open Mystery Gift"
          >
            <RedGiftIcon className="w-6 h-6" />
            {giftReady && (
              <span className="sr-only">Mystery gift ready to claim</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
