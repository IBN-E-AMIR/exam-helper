import React from 'react';
import { NavLink } from 'react-router-dom';
import { useI18n, TranslationKey } from '../i18n';
import { useStore } from '../store';
import { Icon, IconName } from './Icon';

interface NavItem {
  to: string;
  labelKey: TranslationKey;
  icon: IconName;
  mobileNav?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', labelKey: 'navDashboard', icon: 'dashboard', mobileNav: true },
  { to: '/subjects', labelKey: 'navSubjects', icon: 'subjects', mobileNav: true },
  { to: '/notes', labelKey: 'navNotes', icon: 'notes', mobileNav: true },
  { to: '/papers', labelKey: 'navPapers', icon: 'papers', mobileNav: true },
  { to: '/viva', labelKey: 'navViva', icon: 'viva', mobileNav: true },
  { to: '/planner', labelKey: 'navPlanner', icon: 'planner' },
  { to: '/progress', labelKey: 'navProgress', icon: 'progress' },
  { to: '/settings', labelKey: 'navSettings', icon: 'settings' },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t } = useI18n();
  const { state, toggleLang, toggleTheme } = useStore();

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 start-0 border-e border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 z-30">
        <div className="p-5 flex items-center gap-3 border-b border-slate-200 dark:border-slate-800">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-700 to-primary-500 text-white flex items-center justify-center shadow-md shadow-primary-700/25 animate-float-3d">
            <Icon name="cube" className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-base text-slate-900 dark:text-white">{t('appName')}</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{t('archBadge')}</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-primary-700 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`
              }
            >
              <Icon name={item.icon} className="w-5 h-5" />
              <span>{t(item.labelKey)}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="flex-1 min-h-[42px] px-3 rounded-xl bg-primary-50 dark:bg-primary-900/40 text-primary-700 dark:text-primary-100 font-semibold text-sm flex items-center justify-center gap-2 hover:bg-primary-100 dark:hover:bg-primary-900/60 transition"
          >
            <Icon name="globe" className="w-4 h-4" />
            <span>{t('toggleLangBtn')}</span>
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t('themeLabel')}
            className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <Icon name={state.theme === 'light' ? 'moon' : 'sun'} className="w-4 h-4" />
          </button>
        </div>
      </aside>

      <div className="flex-1 md:ps-64 pb-20 md:pb-8">
        <header className="md:hidden sticky top-0 z-20 bg-white/90 dark:bg-slate-900/90 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary-700 text-white flex items-center justify-center">
              <Icon name="cube" className="w-5 h-5" />
            </div>
            <span className="font-bold text-base">{t('appName')}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLang}
              className="min-h-[38px] px-3 rounded-lg bg-primary-50 dark:bg-primary-900/40 text-primary-700 dark:text-primary-100 text-xs font-bold"
            >
              {t('toggleLangBtn')}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t('themeLabel')}
              className="min-h-[38px] min-w-[38px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center"
            >
              <Icon name={state.theme === 'light' ? 'moon' : 'sun'} className="w-4 h-4" />
            </button>
            <NavLink
              to="/settings"
              aria-label={t('navSettings')}
              className="min-h-[38px] min-w-[38px] rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center"
            >
              <Icon name="settings" className="w-4 h-4" />
            </NavLink>
          </div>
        </header>

        <main className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">{children}</main>
      </div>

      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 grid grid-cols-5 py-1.5"
      >
        {NAV_ITEMS.filter((item) => item.mobileNav).map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center py-1 text-[11px] font-semibold ${
                isActive ? 'text-primary-700 dark:text-primary-400' : 'text-slate-500 dark:text-slate-400'
              }`
            }
          >
            <Icon name={item.icon} className="w-5 h-5 mb-0.5" />
            <span className="truncate max-w-[68px]">{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};
