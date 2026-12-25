import {ArrowRight, CheckCircle2, Lock, ShieldCheck, X} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {PRICING_TIERS} from '../data/showcaseCards';
import {PricingTier} from '../types/repo';
import {sanitizeUserInput} from '../utils/sanitize';

export type AuthModalMode = 'login' | 'signup' | 'checkout';

interface AuthCheckoutModalProps {
  isOpen: boolean;
  mode: AuthModalMode;
  selectedPlanId: PricingTier['id'];
  onModeChange: (mode: AuthModalMode) => void;
  onPlanChange: (planId: PricingTier['id']) => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function AuthCheckoutModal({
  isOpen,
  mode,
  selectedPlanId,
  onModeChange,
  onPlanChange,
  onClose,
  onNotify,
}: AuthCheckoutModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setError(null);
    setSubmitted(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, mode, selectedPlanId, onClose]);

  if (!isOpen) return null;

  const activeTier =
    PRICING_TIERS.find((t) => t.id === selectedPlanId) ?? PRICING_TIERS[1];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedEmail = sanitizeUserInput(email, 120).trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (mode !== 'checkout' && password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setError(null);
    setSubmitted(true);
    if (mode === 'checkout') {
      onNotify(`${activeTier.name} checkout session ready for ${cleanedEmail}`);
    } else if (mode === 'signup') {
      onNotify(`Verification link prepared for ${cleanedEmail}`);
    } else {
      onNotify(`Signed in preview ready for ${cleanedEmail}`);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="RepoFrame account and checkout"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-zinc-200 dark:border-[#2A2A34] bg-white dark:bg-[#121216] text-zinc-950 dark:text-[#FAFAFA] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-[#24242C] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#C26D44]" />
            <h2 className="font-display text-base font-bold tracking-tight">
              {mode === 'login'
                ? 'Log in to RepoFrame'
                : mode === 'signup'
                  ? 'Create your account'
                  : `Checkout — ${activeTier.name}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-zinc-500 dark:text-[#A1A1AA] hover:bg-zinc-100 dark:hover:bg-[#1A1A20] hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {/* Mode switcher for login / signup */}
          {mode !== 'checkout' && (
            <div className="grid grid-cols-2 p-1 rounded-full bg-zinc-100 dark:bg-[#0A0A0C] border border-zinc-200 dark:border-[#24242C] mb-5">
              <button
                type="button"
                onClick={() => onModeChange('login')}
                className={`h-8 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-white dark:bg-[#1A1A20] text-zinc-950 dark:text-[#FAFAFA] shadow-sm'
                    : 'text-zinc-500 dark:text-[#A1A1AA]'
                }`}
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => onModeChange('signup')}
                className={`h-8 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-white dark:bg-[#1A1A20] text-zinc-950 dark:text-[#FAFAFA] shadow-sm'
                    : 'text-zinc-500 dark:text-[#A1A1AA]'
                }`}
              >
                Create account
              </button>
            </div>
          )}

          {/* Plan summary in checkout mode */}
          {mode === 'checkout' && (
            <div className="mb-5 space-y-3">
              <div className="grid grid-cols-3 gap-1.5">
                {(['builder', 'pro-yearly', 'lifetime'] as const).map((pid) => {
                  const t = PRICING_TIERS.find((x) => x.id === pid);
                  if (!t) return null;
                  const active = selectedPlanId === pid;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onPlanChange(pid)}
                      className={`p-2 rounded-xl border text-center transition-colors cursor-pointer ${
                        active
                          ? 'border-[#C26D44] bg-[#C26D44]/10 text-zinc-950 dark:text-[#FAFAFA]'
                          : 'border-zinc-200 dark:border-[#24242C] text-zinc-500 dark:text-[#A1A1AA]'
                      }`}
                    >
                      <div className="text-[11px] font-semibold truncate">{t.name.split(' ')[0]}</div>
                      <div className="font-mono text-xs font-bold mt-0.5 tabular-nums">{t.price}</div>
                    </button>
                  );
                })}
              </div>
              <div className="rounded-xl bg-zinc-50 dark:bg-[#0A0A0C] border border-zinc-200 dark:border-[#24242C] px-4 py-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{activeTier.name}</p>
                  <p className="text-[11px] text-zinc-500 dark:text-[#A1A1AA]">
                    Commercial license included
                  </p>
                </div>
                <div className="text-right">
                  <span className="font-display text-xl font-extrabold tabular-nums">
                    {activeTier.price}
                  </span>
                  <span className="text-xs text-zinc-500 dark:text-[#A1A1AA] ml-1">
                    {activeTier.period}
                  </span>
                </div>
              </div>
            </div>
          )}

          {submitted ? (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
              <p className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                {mode === 'checkout'
                  ? `${activeTier.name} request confirmed`
                  : 'Check your email inbox'}
              </p>
              <p className="text-xs text-zinc-600 dark:text-[#A1A1AA] leading-relaxed">
                {mode === 'checkout'
                  ? 'Live billing connects to your Stripe Checkout webhook and activates your seat immediately once payment settles.'
                  : 'Authentication is ready to wire directly to Supabase Auth with email magic links and OAuth providers.'}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-3 inline-flex items-center justify-center h-9 px-5 rounded-full text-xs font-semibold bg-zinc-950 text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0C] cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold text-zinc-700 dark:text-[#D4D4D8] mb-1.5"
                >
                  Work email
                </label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@studio.com"
                  className="w-full h-11 px-3.5 rounded-xl bg-zinc-50 dark:bg-[#0A0A0C] border border-zinc-200 dark:border-[#2A2A34] text-sm text-zinc-950 dark:text-[#FAFAFA] placeholder:text-zinc-400 focus:outline-none focus:border-[#C26D44]"
                />
              </div>

              {mode !== 'checkout' && (
                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-semibold text-zinc-700 dark:text-[#D4D4D8] mb-1.5"
                  >
                    Password
                  </label>
                  <input
                    id="auth-password"
                    type="password"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    required
                    minLength={8}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full h-11 px-3.5 rounded-xl bg-zinc-50 dark:bg-[#0A0A0C] border border-zinc-200 dark:border-[#2A2A34] text-sm text-zinc-950 dark:text-[#FAFAFA] placeholder:text-zinc-400 focus:outline-none focus:border-[#C26D44]"
                  />
                </div>
              )}

              {error && (
                <p role="alert" className="text-xs font-medium text-rose-500">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-11 rounded-full bg-zinc-950 text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0C] text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>
                  {mode === 'login'
                    ? 'Sign in'
                    : mode === 'signup'
                      ? 'Create free account'
                      : `Continue to ${activeTier.name} (${activeTier.price})`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500 dark:text-[#71717A] pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>
                  {mode === 'checkout'
                    ? 'Secured Stripe Checkout flow · Cancel anytime'
                    : 'Zero passwords stored client-side · Supabase Auth ready'}
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
