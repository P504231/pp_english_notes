import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Brain,
  Network,
  ClipboardCheck,
  CalendarPlus,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Sun,
  Moon,
  Monitor,
  ExternalLink,
} from 'lucide-react';

export default function Navbar({
  dueCount,
  todayStr,
  dayOffset,
  onAdvanceDay,
  onResetDay,
  validation,
  onOpenValidator,
  isDark,
  onToggleTheme,
}) {
  const location = useLocation();

  const navItems = [
    { to: '/', label: 'Grammar Hub', icon: BookOpen },
    { to: '/revision', label: 'Revision', icon: Brain, badge: dueCount },
    { to: '/knowledge-map', label: 'Knowledge Map', icon: Network },
    { to: '/practice', label: 'Practice MCQs', icon: ClipboardCheck },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-950/85 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center font-extrabold shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
            EN
          </div>
          <div className="hidden sm:block">
            <div className="font-bold text-slate-900 dark:text-white leading-tight text-sm tracking-tight">
              SSC CGL English Grammar
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">
              60 Rules • Spaced Repetition
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          <nav className="flex items-center gap-1">
            {navItems.map(({ to, label, icon: Icon, badge }) => {
              const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    active
                      ? 'bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                  {badge > 0 && (
                    <span className="ml-0.5 px-1.5 py-0.5 text-[11px] font-bold rounded-full bg-rose-500 text-white leading-none">
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Direct Navigation Link to Computer Notes */}
          <a
            href="https://ppcompnotes.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 ml-1 rounded-xl text-xs font-bold bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-500/30 hover:bg-sky-100 dark:hover:bg-sky-500/25 transition-colors whitespace-nowrap shrink-0"
            title="Open SSC CGL Computer Mains Notes Hub"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Computer Notes</span>
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/90 text-xs font-mono text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70">
            <span>{todayStr}</span>
            {dayOffset > 0 && <span className="text-indigo-600 dark:text-indigo-400 font-semibold">(+{dayOffset}d)</span>}
          </div>
          <button
            onClick={onAdvanceDay}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition-colors"
            title="Advance simulated date by 1 day"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">+1 Day</span>
          </button>
          {dayOffset > 0 && (
            <button onClick={onResetDay} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-amber-300 border border-slate-200/70 dark:border-slate-700 transition-colors"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <button
            onClick={onOpenValidator}
            className={`p-2 rounded-lg border transition-colors ${
              validation.isValid
                ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                : 'border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400'
            }`}
            title="Knowledge Graph Integrity Validator"
          >
            {validation.isValid ? <ShieldCheck className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
