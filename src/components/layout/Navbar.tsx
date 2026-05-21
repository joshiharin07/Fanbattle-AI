'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, BarChart3, Target, Trophy, Zap, Menu, X, LogOut } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { useUserStore } from '@/lib/store/userStore';
import { signOutUser } from '@/lib/firebase/auth';
import toast from 'react-hot-toast';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Dashboard', icon: BarChart3 },
  { href: '/predict', label: 'Predict', icon: Target },
  { href: '/leaderboard', label: 'Leaderboard', icon: Trophy },
  { href: '/insights', label: 'AI Insights', icon: Zap },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, isAuthenticated } = useUserStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOutUser();
      toast.success('Signed out');
    } catch {
      toast.error('Sign out failed');
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16">
        {/* Backdrop */}
        <div
          className="absolute inset-0 border-b"
          style={{
            background: 'rgba(5,8,22,0.85)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderColor: 'rgba(255,255,255,0.06)',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-xs"
              style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)',
                boxShadow: '0 0 20px rgba(59,130,246,0.35)',
              }}
            >
              FB
            </div>
            <span className="font-bold text-[15px] tracking-tight text-white hidden sm:block">
              FanBattle <span style={{ color: '#3B82F6' }}>AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'text-white bg-white/5'
                      : 'text-slate-400 hover:text-white hover:bg-white/3'
                  )}
                  style={isActive ? { color: '#3B82F6' } : {}}
                >
                  <item.icon className="w-3.5 h-3.5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right area */}
          <div className="flex items-center gap-2">
            {/* Live pill */}
            <div
              className="hidden sm:flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs"
              style={{
                background: 'rgba(17,24,39,0.6)',
                borderColor: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
                color: 'rgba(148,163,184,0.9)',
              }}
            >
              <span className="relative flex h-2 w-2">
                <span
                  className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
                  style={{ background: '#22C55E' }}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: '#22C55E' }} />
              </span>
              MI vs CSK · Live
            </div>

            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                {/* XP pill */}
                <div
                  className="hidden lg:flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold"
                  style={{
                    background: 'rgba(59,130,246,0.08)',
                    borderColor: 'rgba(59,130,246,0.2)',
                    color: '#60A5FA',
                  }}
                >
                  <Zap className="w-3 h-3" />
                  {user.xp.toLocaleString()} XP
                </div>

                {/* User + signout */}
                <button
                  onClick={handleSignOut}
                  title="Sign out"
                  className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-all hover:border-red-500/30 hover:text-red-400"
                  style={{
                    background: 'rgba(17,24,39,0.6)',
                    borderColor: 'rgba(255,255,255,0.08)',
                    color: 'rgba(148,163,184,0.9)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #3B82F6, #22C55E)' }}
                  >
                    {user.displayName?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="hidden sm:block">{user.displayName?.split(' ')[0]}</span>
                  <LogOut className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <Link href="/auth/login" className="btn-primary text-sm py-2 px-5">
                Sign In
              </Link>
            )}

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border transition-colors"
              style={{
                background: 'rgba(17,24,39,0.6)',
                borderColor: 'rgba(255,255,255,0.08)',
                color: 'rgba(148,163,184,0.9)',
              }}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-0 right-0 z-40 md:hidden border-b"
            style={{
              background: 'rgba(5,8,22,0.97)',
              backdropFilter: 'blur(20px)',
              borderColor: 'rgba(255,255,255,0.06)',
            }}
          >
            <nav className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                      isActive
                        ? 'text-white'
                        : 'text-slate-400 hover:text-white hover:bg-white/3'
                    )}
                    style={isActive ? { background: 'rgba(59,130,246,0.08)', color: '#60A5FA' } : {}}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
              {isAuthenticated && user && (
                <div
                  className="flex items-center justify-between pt-3 mt-2"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <span className="text-xs text-slate-400 flex items-center gap-1.5">
                    <Zap className="w-3 h-3" style={{ color: '#60A5FA' }} />
                    {user.xp.toLocaleString()} XP
                  </span>
                  <button onClick={handleSignOut} className="text-xs text-red-400 flex items-center gap-1">
                    <LogOut className="w-3 h-3" /> Sign Out
                  </button>
                </div>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
