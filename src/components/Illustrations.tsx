import React from 'react';

export const WalletCashIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    {/* Green cash peeking out */}
    <rect x="7" y="4" width="20" height="12" rx="2.5" transform="rotate(-8 7 4)" fill="#22C55E" />
    <rect x="9.5" y="6.5" width="15" height="7" rx="1.5" transform="rotate(-8 9.5 6.5)" fill="#86EFAC" />
    <circle cx="17" cy="9" r="2.2" fill="#16A34A" />
    {/* Purple wallet body */}
    <rect x="4" y="10" width="26" height="20" rx="4.5" fill="#7C3AED" />
    <rect x="4" y="10" width="26" height="6" rx="3" fill="#6D28D9" />
    {/* Wallet clasp */}
    <rect x="21" y="17" width="10.5" height="7" rx="3.5" fill="#A855F7" />
    <circle cx="25" cy="20.5" r="1.6" fill="#FDE047" />
  </svg>
);

export const RedGiftIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    {/* Ribbon bow */}
    <path
      d="M16 9.5C13.5 9.5 10.5 7.5 11.2 5.2C11.8 3.3 14.8 4.2 16 7.5C17.2 4.2 20.2 3.3 20.8 5.2C21.5 7.5 18.5 9.5 16 9.5Z"
      fill="#EF4444"
    />
    {/* Gift lid */}
    <rect x="4.5" y="9.5" width="23" height="5" rx="2" fill="#EF4444" />
    {/* Gift box body */}
    <rect x="6.5" y="15.5" width="19" height="12" rx="2.5" fill="#DC2626" />
    {/* White vertical ribbon */}
    <rect x="14.2" y="9.5" width="3.6" height="18" fill="#FEE2E2" />
    {/* Sparkle accents */}
    <path d="M27 6L28 4L29 6L31 7L29 8L28 10L27 8L25 7L27 6Z" fill="#FCA5A5" />
    <circle cx="4.5" cy="7" r="1.2" fill="#FCA5A5" />
  </svg>
);

export const GoldRCoin: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <circle cx="14" cy="14" r="13" fill="#EAB308" />
    <circle cx="14" cy="14" r="11" fill="url(#goldCoinGrad)" stroke="#FEF08A" strokeWidth="1.2" />
    <path
      d="M10.5 19V9.2H14.8C16.7 9.2 17.9 10.2 17.9 11.9C17.9 13.2 17.1 14.1 15.8 14.4L18.2 19H15.8L13.7 14.7H12.6V19H10.5ZM12.6 13H14.5C15.4 13 15.9 12.6 15.9 11.9C15.9 11.2 15.4 10.8 14.5 10.8H12.6V13Z"
      fill="#92400E"
    />
    <defs>
      <linearGradient id="goldCoinGrad" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
        <stop stopColor="#FDE047" />
        <stop offset="1" stopColor="#F59E0B" />
      </linearGradient>
    </defs>
  </svg>
);

export const PurpleGemIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <polygon points="14,2 24,8 24,20 14,26 4,20 4,8" fill="#7C3AED" stroke="#4C1D95" strokeWidth="1.4" />
    <polygon points="14,5 21,9.5 21,18.5 14,23 7,18.5 7,9.5" fill="#C084FC" />
    <polygon points="14,5 21,9.5 14,14 7,9.5" fill="#E9D5FF" />
    <polygon points="14,14 21,18.5 14,23" fill="#9333EA" />
  </svg>
);

export const SuperOfferCoinsArt: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    {/* Decorative coral rounded pill top-right */}
    <rect x="62" y="10" width="48" height="18" rx="9" fill="#EA580C" opacity="0.85" />
    {/* Coin stack back */}
    <ellipse cx="78" cy="94" rx="28" ry="12" fill="#D97706" />
    <ellipse cx="78" cy="88" rx="28" ry="12" fill="#FBBF24" stroke="#FDE68A" strokeWidth="1.5" />
    <ellipse cx="76" cy="76" rx="28" ry="12" fill="#D97706" />
    <ellipse cx="76" cy="70" rx="28" ry="12" fill="#FCD34D" stroke="#FEF08A" strokeWidth="1.5" />
    <ellipse cx="80" cy="58" rx="28" ry="12" fill="#D97706" />
    <ellipse cx="80" cy="52" rx="28" ry="12" fill="#FBBF24" stroke="#FEF08A" strokeWidth="1.5" />
    <ellipse cx="82" cy="40" rx="28" ry="12" fill="#D97706" />
    <ellipse cx="82" cy="34" rx="28" ry="12" fill="#FDE047" stroke="#FEF9C3" strokeWidth="1.5" />
    {/* R emblem on top coin */}
    <text x="74" y="38" fill="#B45309" fontSize="14" fontWeight="800" fontFamily="Outfit, sans-serif">
      R
    </text>
    {/* Front leaning coins */}
    <circle cx="52" cy="86" r="21" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
    <circle cx="52" cy="86" r="15" fill="#FACC15" />
    <text x="45" y="92" fill="#B45309" fontSize="18" fontWeight="800" fontFamily="Outfit, sans-serif">
      R
    </text>
    <circle cx="96" cy="96" r="19" fill="#F59E0B" stroke="#FEF08A" strokeWidth="2" />
    <circle cx="96" cy="96" r="13" fill="#FDE047" />
    <text x="90" y="101" fill="#B45309" fontSize="15" fontWeight="800" fontFamily="Outfit, sans-serif">
      R
    </text>
  </svg>
);

export const PlayGameTilesArt: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    {/* Confetti dots and squiggles */}
    <path d="M52 24C57 18 65 26 70 19" stroke="#F43F5E" strokeWidth="3.5" strokeLinecap="round" />
    <circle cx="43" cy="56" r="3" fill="#818CF8" />
    <circle cx="52" cy="70" r="2.5" fill="#F59E0B" />
    <circle cx="64" cy="36" r="2.2" fill="#FACC15" />
    {/* Tilted 2x2 purple game tiles */}
    <g transform="translate(86, 66) rotate(45)">
      {/* Top-left tile (Star) */}
      <rect x="-32" y="-32" width="30" height="30" rx="6" fill="#7C3AED" stroke="#C4B5FD" strokeWidth="1.5" />
      <path
        d="M-17 -23L-14.8 -18.5L-9.8 -17.8L-13.4 -14.3L-12.5 -9.3L-17 -11.7L-21.5 -9.3L-20.6 -14.3L-24.2 -17.8L-19.2 -18.5L-17 -23Z"
        fill="#FFFFFF"
      />
      {/* Top-right tile (Heart) */}
      <rect x="2" y="-32" width="30" height="30" rx="6" fill="#6D28D9" stroke="#C4B5FD" strokeWidth="1.5" />
      <path
        d="M17 -11C17 -11 10 -15.4 10 -19.8C10 -22.1 11.8 -23.8 14 -23.8C15.4 -23.8 16.5 -23 17 -22C17.5 -23 18.6 -23.8 20 -23.8C22.2 -23.8 24 -22.1 24 -19.8C24 -15.4 17 -11 17 -11Z"
        fill="#FFFFFF"
      />
      {/* Bottom-left tile (Planet) */}
      <rect x="-32" y="2" width="30" height="30" rx="6" fill="#8B5CF6" stroke="#DDD6FE" strokeWidth="1.5" />
      <circle cx="-17" cy="17" r="5.5" fill="#FFFFFF" />
      <ellipse cx="-17" cy="17" rx="10" ry="3" transform="rotate(-22 -17 17)" stroke="#FFFFFF" strokeWidth="2" />
      {/* Bottom-right tile */}
      <rect x="2" y="2" width="30" height="30" rx="6" fill="#7C3AED" stroke="#C4B5FD" strokeWidth="1.5" />
      <rect x="11" y="11" width="12" height="12" rx="3" fill="#DDD6FE" opacity="0.65" />
    </g>
  </svg>
);

export const DailyStreakArt: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
    <circle cx="64" cy="54" r="24" fill="#FDE047" opacity="0.55" />
    <path
      d="M66 24C66 24 80 38 80 54C80 65.5 71 74 60 74C49 74 42 66 42 56C42 48 47 41 51 37C51 44 55 47 58 47C57 38 61 30 66 24Z"
      fill="#F59E0B"
    />
    <path
      d="M62 42C62 42 70 50 70 59C70 65.5 65 70 59 70C53 70 49 65.5 49 60C49 54 53 49 56 47C56 51 58 53 60 53C59.5 48 60.5 45 62 42Z"
      fill="#FEF08A"
    />
    <circle cx="48" cy="72" r="14" fill="#FBBF24" stroke="#FEF9C3" strokeWidth="2" />
    <text x="43" y="77" fill="#92400E" fontSize="13" fontWeight="800" fontFamily="Outfit, sans-serif">
      R
    </text>
  </svg>
);

export const InviteGiftIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <path d="M12 10L14 7L16 10L19 11L16 12L14 15L12 12L9 11L12 10Z" fill="#9333EA" />
    <circle cx="24" cy="9" r="3" fill="#A855F7" />
    <circle cx="30" cy="14" r="2.2" fill="#C084FC" />
    <rect x="13" y="18" width="19" height="15" rx="3.5" fill="#F0ABFC" />
    <rect x="11" y="15" width="23" height="5" rx="2" fill="#D946EF" />
    <path d="M22.5 23.5C22.5 23.5 19 21 19 19C19 17.8 20 17 21 17C21.8 17 22.3 17.5 22.5 18C22.7 17.5 23.2 17 24 17C25 17 26 17.8 26 19C26 21 22.5 23.5 22.5 23.5Z" fill="#FFFFFF" />
  </svg>
);

export const PlayTimeBadgeIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    <circle cx="20" cy="20" r="16" fill="#9333EA" />
    <circle cx="20" cy="20" r="14" fill="url(#playtimeGrad)" />
    <path
      d="M23.5 14V25.5M23.5 19.8C23.5 22.8 21.3 25 18.4 25C15.5 25 13.5 22.8 13.5 19.8C13.5 16.8 15.5 14.5 18.4 14.5C21.3 14.5 23.5 16.8 23.5 19.8Z"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient id="playtimeGrad" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
        <stop stopColor="#A855F7" />
        <stop offset="1" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
  </svg>
);

export const DailyChallengePodiumIcon: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 40 40" fill="none" className={className} aria-hidden="true">
    {/* Trophy */}
    <path d="M15 8H25V13C25 15.8 22.8 18 20 18C17.2 18 15 15.8 15 13V8Z" fill="#FACC15" />
    <rect x="18.8" y="18" width="2.4" height="3.5" fill="#EAB308" />
    {/* Podium blocks */}
    <rect x="6" y="25" width="9" height="9" rx="1.5" fill="#A855F7" />
    <rect x="15.5" y="21" width="9" height="13" rx="1.5" fill="#7C3AED" />
    <rect x="25" y="27" width="9" height="7" rx="1.5" fill="#38BDF8" />
    <text x="9" y="32" fill="#FFFFFF" fontSize="6.5" fontWeight="700">2</text>
    <text x="18.5" y="29.5" fill="#FFFFFF" fontSize="7" fontWeight="700">1</text>
    <text x="28" y="32.5" fill="#FFFFFF" fontSize="6" fontWeight="700">3</text>
  </svg>
);

export const FloatingHomeHouseIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
    <path
      d="M4.5 12.2C4.5 11.1 5 10 5.9 9.3L12.1 4.4C13.2 3.5 14.8 3.5 15.9 4.4L22.1 9.3C23 10 23.5 11.1 23.5 12.2V21C23.5 22.9 21.9 24.5 20 24.5H8C6.1 24.5 4.5 22.9 4.5 21V12.2Z"
      fill="#FFFFFF"
    />
    <rect x="11.5" y="15.5" width="5" height="6" rx="2.5" fill="#9333EA" />
  </svg>
);

export const GooglePlayLogo: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect width="48" height="48" rx="12" fill="#FFFFFF" />
    <path d="M14.2 10.6C13.8 11 13.5 11.7 13.5 12.6V35.4C13.5 36.3 13.8 37 14.2 37.4L14.4 37.5L27.2 24.7V24.5V24.3L14.4 10.5L14.2 10.6Z" fill="#32BBFF" />
    <path d="M31.5 29L27.2 24.7V24.5V24.3L31.5 20L31.6 20.1L36.7 23C38.1 23.8 38.1 25.2 36.7 26L31.6 28.9L31.5 29Z" fill="#FFCE00" />
    <path d="M31.6 28.9L27.2 24.5L14.2 37.5C14.7 38 15.5 38.1 16.4 37.5L31.6 28.9Z" fill="#F14336" />
    <path d="M31.6 20.1L16.4 11.5C15.5 10.9 14.7 11 14.2 11.5L27.2 24.5L31.6 20.1Z" fill="#00F076" />
  </svg>
);

export const ImpsLogo: React.FC<{ className?: string }> = ({ className = 'w-12 h-12' }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
    <rect width="48" height="48" rx="12" fill="#FFFFFF" />
    <path d="M11 21L24 12L37 21H11Z" fill="#1D4ED8" />
    <rect x="14" y="23" width="4" height="10" rx="1" fill="#3B82F6" />
    <rect x="22" y="23" width="4" height="10" rx="1" fill="#F97316" />
    <rect x="30" y="23" width="4" height="10" rx="1" fill="#16A34A" />
    <rect x="10" y="34" width="28" height="3.5" rx="1.5" fill="#1E3A8A" />
  </svg>
);

