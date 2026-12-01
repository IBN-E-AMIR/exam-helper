import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n, TranslationKey } from '../i18n';
import { Tilt3DCard } from '../components/ui';
import { Icon } from '../components/Icon';

export const ComingSoon: React.FC<{ titleKey: TranslationKey }> = ({ titleKey }) => {
  const { t } = useI18n();

  return (
    <div className="max-w-lg mx-auto py-12">
      <Tilt3DCard className="p-8 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-primary-50 dark:bg-primary-900/40 text-primary-700 dark:text-primary-400 flex items-center justify-center animate-float-3d">
          <Icon name="cube" className="w-8 h-8" />
        </div>
        <h1 className="text-xl font-bold">{t(titleKey)}</h1>
        <p className="text-sm font-semibold text-primary-700 dark:text-primary-400">
          {t('comingSoonTitle')}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400">{t('comingSoonDesc')}</p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-primary-700 text-white text-sm font-bold hover:bg-primary-800 transition"
          >
            {t('backToDashboard')}
          </Link>
        </div>
      </Tilt3DCard>
    </div>
  );
};
