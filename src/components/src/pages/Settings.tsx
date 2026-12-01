import React, { useState } from 'react';
import { useI18n } from '../i18n';
import { useStore } from '../store';
import { Tilt3DCard } from '../components/ui';

export const Settings: React.FC = () => {
  const { t } = useI18n();
  const { state, setLang, setTheme, updateProfile, resetDemo } = useStore();
  const [name, setName] = useState(state.studentNameEn);
  const [sap, setSap] = useState(state.sapId);
  const [resetNotice, setResetNotice] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && sap.trim()) {
      updateProfile(name.trim(), sap.trim());
    }
  };

  const handleReset = () => {
    resetDemo();
    setName('Abdullah');
    setSap('70195396');
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 2500);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">{t('settingsTitle')}</h1>

      <Tilt3DCard className="p-6 space-y-5">
        <div>
          <label className="block text-sm font-bold mb-2">{t('languageLabel')}</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`min-h-[44px] rounded-xl font-bold text-sm border transition ${
                state.lang === 'en'
                  ? 'bg-primary-700 text-white border-primary-700'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang('ur')}
              className={`min-h-[44px] rounded-xl font-bold text-sm border transition ${
                state.lang === 'ur'
                  ? 'bg-primary-700 text-white border-primary-700'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              اردو
            </button>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold mb-2">{t('themeLabel')}</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`min-h-[44px] rounded-xl font-bold text-sm border transition ${
                state.theme === 'light'
                  ? 'bg-primary-700 text-white border-primary-700'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              {t('lightTheme')}
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`min-h-[44px] rounded-xl font-bold text-sm border transition ${
                state.theme === 'dark'
                  ? 'bg-primary-700 text-white border-primary-700'
                  : 'border-slate-200 dark:border-slate-700'
              }`}
            >
              {t('darkTheme')}
            </button>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
          <div>
            <label className="block text-sm font-bold mb-1">{t('studentNameLabel')}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1">{t('sapIdLabel')}</label>
            <input
              type="text"
              value={sap}
              onChange={(e) => setSap(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              className="min-h-[44px] px-5 rounded-xl bg-primary-700 text-white font-bold text-sm hover:bg-primary-800 transition"
            >
              Save
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="min-h-[44px] px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {t('resetDemoBtn')}
            </button>
            {resetNotice && (
              <span className="text-xs font-bold text-emerald-600">{t('resetDoneMsg')}</span>
            )}
          </div>
        </form>
      </Tilt3DCard>
    </div>
  );
};
