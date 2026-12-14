import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  History,
  X,
} from 'lucide-react';
import { REDEEM_OPTIONS } from '../data/mockData';
import { RedeemOption, TransactionRecord } from '../types';
import { GoldRCoin, GooglePlayLogo, ImpsLogo, WalletCashIcon } from './Illustrations';

interface RedeemViewProps {
  coins: number;
  userEmail: string;
  transactions: TransactionRecord[];
  onRedeem: (option: RedeemOption, payoutDetails: string) => void;
}

export const RedeemView: React.FC<RedeemViewProps> = ({
  coins,
  userEmail,
  transactions,
  onRedeem,
}) => {
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [selectedOption, setSelectedOption] = useState<RedeemOption | null>(null);
  const [withdrawSuccess, setWithdrawSuccess] = useState<string | null>(null);

  // Google Play form state
  const [gpEmail, setGpEmail] = useState(userEmail);

  // IMPS form state
  const [accountHolder, setAccountHolder] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [ifscCode, setIfscCode] = useState('');
  const [upiId, setUpiId] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const inrBalance = (coins / 300).toFixed(2);
  const googlePlayOptions = REDEEM_OPTIONS.filter(
    (item) => item.category === 'google-play'
  );
  const impsOptions = REDEEM_OPTIONS.filter((item) => item.category === 'imps');
  const redemptionHistory = transactions.filter((tx) => tx.type === 'redeem');

  const openWithdrawModal = (option: RedeemOption) => {
    setSelectedOption(option);
    setWithdrawSuccess(null);
    setFormError(null);
    setGpEmail(userEmail);
  };

  const closeWithdrawModal = () => {
    setSelectedOption(null);
    setWithdrawSuccess(null);
    setFormError(null);
  };

  const handleWithdrawSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOption) return;

    if (coins < selectedOption.costCoins) {
      return;
    }

    if (selectedOption.category === 'google-play') {
      const trimmedEmail = gpEmail.trim();
      if (!trimmedEmail || !trimmedEmail.includes('@')) {
        setFormError('Please enter a valid email address.');
        return;
      }
      const details = `Email: ${trimmedEmail}`;
      onRedeem(selectedOption, details);
      setWithdrawSuccess(
        `Withdrawal submitted! ₹${selectedOption.inrValue} Google Play code will be sent to ${trimmedEmail}.`
      );
    } else {
      const holder = accountHolder.trim();
      const accNo = accountNumber.trim();
      const ifsc = ifscCode.trim().toUpperCase();
      const upi = upiId.trim();

      if (!holder || !accNo || !ifsc || !upi) {
        setFormError('Please fill in all IMPS bank and UPI fields.');
        return;
      }

      const maskedAcc =
        accNo.length > 4 ? `••••${accNo.slice(-4)}` : accNo;
      const details = `${holder} · A/C ${maskedAcc} (${ifsc}) · ${upi}`;
      onRedeem(selectedOption, details);
      setWithdrawSuccess(
        `Withdrawal submitted! ₹${selectedOption.inrValue} IMPS request is now Pending.`
      );
    }
  };

  const renderRewardCard = (option: RedeemOption) => {
    const progressPct = Math.min(100, Math.round((coins / option.costCoins) * 100));

    return (
      <div
        key={option.id}
        onClick={() => openWithdrawModal(option)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openWithdrawModal(option);
          }
        }}
        className="min-w-[218px] sm:min-w-[232px] snap-start rounded-2xl bg-[#EBF4FF] hover:bg-[#E1EEFF] border border-sky-200/80 p-3.5 flex flex-col justify-between gap-3 shrink-0 shadow-2xs cursor-pointer transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        {/* Top Row: Brand Logo + Info */}
        <div className="flex items-start gap-2.5">
          {option.category === 'google-play' ? (
            <GooglePlayLogo className="w-11 h-11 shrink-0 shadow-2xs rounded-xl" />
          ) : (
            <ImpsLogo className="w-11 h-11 shrink-0 shadow-2xs rounded-xl" />
          )}

          <div className="min-w-0 flex-1">
            <div className="text-xs font-bold text-slate-900 truncate">
              {option.title}
            </div>
            <div className="text-[11px] font-medium text-sky-700 mt-0.5 tabular-nums">
              {option.costCoins.toLocaleString()} Coins = ₹{option.inrValue}
            </div>
            {option.badgeText && (
              <div className="text-[11px] font-semibold text-amber-700 mt-0.5">
                {option.badgeText}
              </div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 tabular-nums">
            <span>
              {Math.min(coins, option.costCoins).toLocaleString()} of{' '}
              {option.costCoins.toLocaleString()}
            </span>
            <span className="text-sky-700 font-semibold">{progressPct}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-sky-200/80 overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Blue Price Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            openWithdrawModal(option);
          }}
          className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-semibold flex items-center justify-between gap-2 shadow-xs transition active:scale-[0.98]"
        >
          <span className="flex items-center gap-1 tabular-nums">
            <GoldRCoin className="w-3.5 h-3.5" />
            <span>{option.costCoins.toLocaleString()} Coins</span>
          </span>
          <span className="font-bold text-sm tabular-nums">
            ₹{option.inrValue}
          </span>
        </button>
      </div>
    );
  };

  const insufficientNeed = selectedOption
    ? Math.max(0, selectedOption.costCoins - coins)
    : 0;
  const hasEnoughCoins = selectedOption ? coins >= selectedOption.costCoins : false;

  return (
    <div className="space-y-5 pb-4">
      {/* Top Redeem Header with History Clock Icon */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-xl font-bold text-slate-900">
            Redeem Coins
          </h1>
          <p className="text-xs text-slate-500">
            300 Coins = ₹1.00 · Tap any card to withdraw
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowHistoryModal(true)}
          aria-label="View Redemption History"
          className="w-11 h-11 rounded-2xl border border-slate-200 bg-white hover:border-purple-300 hover:bg-purple-50/60 text-slate-700 flex items-center justify-center shadow-2xs transition active:scale-95 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
        >
          <History className="w-5 h-5" />
        </button>
      </div>

      {/* Balance Summary Card */}
      <section className="rounded-3xl bg-gradient-to-br from-[#8B5CF6] via-[#7C3AED] to-[#6D28D9] p-4 sm:p-5 text-white shadow-md shadow-purple-500/20">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-purple-100 font-medium">Total Balance</div>
            <div className="font-display text-3xl font-bold tabular-nums mt-0.5">
              ₹ {inrBalance}
            </div>
            <div className="flex items-center gap-1.5 mt-1.5 text-xs text-purple-100">
              <GoldRCoin className="w-4 h-4" />
              <span className="tabular-nums font-semibold">
                {coins.toLocaleString()} Coins
              </span>
              <span aria-hidden="true">·</span>
              <span>300 Coins = ₹ 1.00</span>
            </div>
          </div>
          <div className="w-13 h-13 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0">
            <WalletCashIcon className="w-8 h-8" />
          </div>
        </div>
      </section>

      {/* Section 1: Redeem points as Google Play (IN) */}
      <section aria-labelledby="gp-heading" className="space-y-2.5">
        <h2
          id="gp-heading"
          className="font-display text-base sm:text-lg font-semibold text-slate-900"
        >
          Redeem points as Google Play (IN)
        </h2>

        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x pb-1">
          {googlePlayOptions.map(renderRewardCard)}
        </div>
      </section>

      {/* Section 2: Redeem points as IMPS */}
      <section aria-labelledby="imps-heading" className="space-y-2.5">
        <h2
          id="imps-heading"
          className="font-display text-base sm:text-lg font-semibold text-slate-900"
        >
          Redeem points as IMPS
        </h2>

        <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x pb-1 md:grid md:grid-cols-3">
          {impsOptions.map(renderRewardCard)}
        </div>
      </section>

      {/* Withdrawal Popup Modal */}
      {selectedOption && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
            <div className="sm:hidden w-10 h-1.5 bg-slate-200 rounded-full mx-auto mt-3" />

            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                {selectedOption.category === 'google-play' ? (
                  <GooglePlayLogo className="w-9 h-9 rounded-xl border border-slate-100" />
                ) : (
                  <ImpsLogo className="w-9 h-9 rounded-xl border border-slate-100" />
                )}
                <div>
                  <h3 className="font-display text-base font-bold text-slate-900">
                    Withdraw {selectedOption.title}
                  </h3>
                  <div className="text-xs text-slate-500 tabular-nums">
                    {selectedOption.costCoins.toLocaleString()} Coins = ₹
                    {selectedOption.inrValue}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={closeWithdrawModal}
                aria-label="Close withdrawal modal"
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto">
              {withdrawSuccess ? (
                <div className="text-center py-4 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display text-lg font-bold text-slate-900">
                      Withdrawal Requested
                    </h4>
                    <p className="text-sm text-slate-600">{withdrawSuccess}</p>
                  </div>
                  <div className="flex items-center gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        closeWithdrawModal();
                        setShowHistoryModal(true);
                      }}
                      className="flex-1 min-h-[44px] rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition"
                    >
                      View History
                    </button>
                    <button
                      type="button"
                      onClick={closeWithdrawModal}
                      className="flex-1 min-h-[44px] rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold transition"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleWithdrawSubmit} className="space-y-4">
                  {/* Reward Summary Strip */}
                  <div className="rounded-2xl bg-[#EBF4FF] border border-sky-200/80 p-3 flex items-center justify-between text-xs">
                    <span className="text-slate-600 font-medium">Your Balance</span>
                    <span className="font-bold text-slate-900 tabular-nums flex items-center gap-1">
                      <GoldRCoin className="w-4 h-4" />
                      <span>
                        {coins.toLocaleString()} /{' '}
                        {selectedOption.costCoins.toLocaleString()} Coins
                      </span>
                    </span>
                  </div>

                  {/* Form Fields by Category */}
                  {selectedOption.category === 'google-play' ? (
                    <div className="space-y-1.5">
                      <label
                        htmlFor="gp-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Email Address
                      </label>
                      <input
                        id="gp-email"
                        type="email"
                        value={gpEmail}
                        onChange={(e) => {
                          setGpEmail(e.target.value);
                          setFormError(null);
                        }}
                        placeholder="you@example.com"
                        className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      />
                      <p className="text-[11px] text-slate-500">
                        Your ₹{selectedOption.inrValue} Google Play (IN) code will be delivered to this email.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <label
                          htmlFor="imps-holder"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Account Holder Name
                        </label>
                        <input
                          id="imps-holder"
                          type="text"
                          value={accountHolder}
                          onChange={(e) => {
                            setAccountHolder(e.target.value);
                            setFormError(null);
                          }}
                          placeholder="e.g. Shayan Khan"
                          className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        />
                      </div>

                      <div className="space-y-1">
                        <label
                          htmlFor="imps-account"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Bank Account Number
                        </label>
                        <input
                          id="imps-account"
                          type="text"
                          inputMode="numeric"
                          value={accountNumber}
                          onChange={(e) => {
                            setAccountNumber(e.target.value);
                            setFormError(null);
                          }}
                          placeholder="Enter bank account number"
                          className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <label
                            htmlFor="imps-ifsc"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            IFSC Code
                          </label>
                          <input
                            id="imps-ifsc"
                            type="text"
                            value={ifscCode}
                            onChange={(e) => {
                              setIfscCode(e.target.value.toUpperCase());
                              setFormError(null);
                            }}
                            placeholder="e.g. SBIN0001234"
                            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 uppercase focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                        </div>

                        <div className="space-y-1">
                          <label
                            htmlFor="imps-upi"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            UPI ID
                          </label>
                          <input
                            id="imps-upi"
                            type="text"
                            value={upiId}
                            onChange={(e) => {
                              setUpiId(e.target.value);
                              setFormError(null);
                            }}
                            placeholder="e.g. name@okaxis"
                            className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Red Insufficient Coins Message */}
                  {!hasEnoughCoins && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-red-600 tabular-nums"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>
                        Insufficient Coins (Need {insufficientNeed.toLocaleString()}{' '}
                        more coins)
                      </span>
                    </div>
                  )}

                  {/* Form Validation Error */}
                  {hasEnoughCoins && formError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-red-600"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={!hasEnoughCoins}
                    className={`w-full min-h-[46px] rounded-2xl text-sm font-semibold transition ${
                      hasEnoughCoins
                        ? 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white active:scale-[0.98] shadow-sm'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    Confirm Withdraw
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Redemption History Modal */}
      {showHistoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/50 backdrop-blur-xs p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[82vh] flex flex-col overflow-hidden">
            <div className="sm:hidden w-10 h-1.5 bg-slate-200 rounded-full mx-auto mt-3" />

            <div className="flex items-center justify-between px-5 pt-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-purple-600" />
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Redemption History
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                aria-label="Close history"
                className="w-10 h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto divide-y divide-slate-100">
              {redemptionHistory.length > 0 ? (
                redemptionHistory.map((tx) => (
                  <div
                    key={tx.id}
                    className="py-3 flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-xl bg-sky-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-900 truncate">
                          {tx.title}
                        </div>
                        {tx.details && (
                          <div className="text-xs text-slate-600 truncate mt-0.5">
                            {tx.details}
                          </div>
                        )}
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                          <span>{tx.timestamp}</span>
                          <span aria-hidden="true">·</span>
                          <span
                            className={
                              tx.status === 'Pending'
                                ? 'text-amber-600 font-semibold'
                                : 'text-emerald-600 font-semibold'
                            }
                          >
                            {tx.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-sm font-bold text-slate-900 tabular-nums shrink-0">
                      {tx.amountCoins.toLocaleString()} Coins
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-10 text-center text-sm text-slate-500">
                  No redemption requests yet.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
