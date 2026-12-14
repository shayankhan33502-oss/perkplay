import React from 'react';
import { Award, Gift, User, Wallet } from 'lucide-react';
import { TabId } from '../types';
import { FloatingHomeHouseIcon } from './Illustrations';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  const navItems: {
    id: TabId;
    label: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'redeem',
      label: 'Redeem',
      icon: <Wallet className="w-5 h-5" strokeWidth={activeTab === 'redeem' ? 2.4 : 1.8} />,
    },
    {
      id: 'invite',
      label: 'Invite',
      icon: <Gift className="w-5 h-5" strokeWidth={activeTab === 'invite' ? 2.4 : 1.8} />,
    },
    {
      id: 'home',
      label: 'Home',
      icon: <FloatingHomeHouseIcon className="w-7 h-7" />,
    },
    {
      id: 'ranking',
      label: 'Ranking',
      icon: <Award className="w-5 h-5" strokeWidth={activeTab === 'ranking' ? 2.4 : 1.8} />,
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <User className="w-5 h-5" strokeWidth={activeTab === 'profile' ? 2.4 : 1.8} />,
    },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 pointer-events-none"
    >
      <div className="max-w-3xl mx-auto pointer-events-auto bg-white/95 backdrop-blur-md border-t border-slate-100 md:border md:border-b-0 md:rounded-t-3xl shadow-[0_-6px_28px_rgba(124,58,237,0.08)]">
        <div className="grid grid-cols-5 items-center h-[58px] px-1 sm:px-4">
          {navItems.map((item) => {
            if (item.id === 'home') {
              const isHome = activeTab === 'home';
              return (
                <div key={item.id} className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => onSelectTab('home')}
                    aria-label="Home"
                    aria-current={isHome ? 'page' : undefined}
                    className={`-mt-7 w-14 h-14 rounded-full flex items-center justify-center ring-4 ring-white transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-purple-300 ${
                      isHome
                        ? 'bg-gradient-to-br from-[#A855F7] to-[#7C3AED] shadow-lg shadow-purple-500/35 scale-105'
                        : 'bg-gradient-to-br from-[#9333EA] to-[#6D28D9] shadow-md shadow-purple-500/25 opacity-90 hover:opacity-100'
                    }`}
                  >
                    {item.icon}
                  </button>
                </div>
              );
            }

            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                  isActive
                    ? 'text-purple-700 font-semibold'
                    : 'text-slate-500 hover:text-slate-800 font-medium'
                }`}
              >
                <span className="transition-transform duration-150">
                  {item.icon}
                </span>
                <span className="text-[11px] leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
