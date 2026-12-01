import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n, TranslationKey } from '../i18n';
import { useStore } from '../store';
import { TODAY_TASKS, WEAK_TOPICS, DEMO_SUBJECTS } from '../data';
import { Tilt3DCard, ProgressBar } from '../components/ui';
import { Icon, IconName } from '../components/Icon';

export const Dashboard: React.FC = () => {
  const { lang, t, formatNumber, formatPercent, formatDate } = useI18n();
  const { state, toggleTask } = useStore();

  const studentName = lang === 'ur' ? state.studentNameUr : state.studentNameEn;
  const daysRemaining = Math.max(
    0,
    Math.ceil((new Date(state.examDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
  );

  const quickActions: { to: string; labelKey: TranslationKey; icon: IconName }[] = [
    { to: '/notes', labelKey: 'actionAddNotes', icon: 'notes' },
    { to: '/papers', labelKey: 'actionMockPaper', icon: 'papers' },
    { to: '/viva', labelKey: 'actionStartViva', icon: 'viva' },
    { to: '/planner', labelKey: 'actionPlanExam', icon: 'planner' },
  ];

  return (
    <div className="space-y-6">
      <Tilt3DCard className="p-6 bg-gradient-to-br from-primary-800 via-primary-700 to-primary-600 text-white border-none">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5 pop-3d">
            <p className="text-xs font-semibold text-primary-100">{t('programLabel')}</p>
            <h1 className="text-2xl sm:text-3xl font-bold">
              {t('welcomeBack')}، {studentName}
            </h1>
            <p className="text-sm text-primary-100">
              {t('studentMeta')}: <span className="font-bold">{formatNumber(state.sapId)}</span> •{' '}
              {formatDate(state.examDate)}
            </p>
          </div>
          <div className="self-start sm:self-center px-4 py-3 rounded-2xl bg-white/15 backdrop-blur border border-white/20 text-center animate-float-3d">
            <div className="text-2xl font-extrabold text-accent-400">
              {formatNumber(daysRemaining)}
            </div>
            <div className="text-xs text-primary-100">{t('daysLeft')}</div>
          </div>
        </div>
      </Tilt3DCard>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Tilt3DCard className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary-50 dark:bg-primary-900/40 text-primary-700 dark:text-primary-400 flex items-center justify-center">
            <Icon name="calendar" className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{t('daysLeft')}</div>
            <div className="text-xl font-bold">
              {formatNumber(daysRemaining)} {t('daysUnit')}
            </div>
          </div>
        </Tilt3DCard>

        <Tilt3DCard className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-900/30 text-accent-600 dark:text-accent-400 flex items-center justify-center">
            <Icon name="flame" className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{t('studyStreak')}</div>
            <div className="text-xl font-bold">
              {formatNumber(state.streakDays)} {t('daysUnit')}
            </div>
          </div>
        </Tilt3DCard>

        <Tilt3DCard className="p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Icon name="clock" className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">{t('studiedToday')}</div>
            <div className="text-xl font-bold">
              {formatNumber(state.studiedMinutesToday)} {t('minutesUnit')}
            </div>
          </div>
        </Tilt3DCard>
      </div>

      <section aria-label={t('quickActions')}>
        <h2 className="text-base font-bold mb-3">{t('quickActions')}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {quickActions.map((act) => (
            <Link
              key={act.to}
              to={act.to}
              className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary-600 dark:hover:border-primary-500 flex items-center justify-between gap-2 transition shadow-sm hover:-translate-y-0.5"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-primary-50 dark:bg-primary-900/40 text-primary-700 dark:text-primary-400 flex items-center justify-center">
                  <Icon name={act.icon} className="w-4 h-4" />
                </span>
                <span className="text-sm font-semibold">{t(act.labelKey)}</span>
              </div>
              <Icon name="arrow" className="w-4 h-4 text-slate-400" flipInRtl />
            </Link>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Tilt3DCard className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">{t('todaysPlan')}</h2>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-50 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300">
              {formatNumber(state.completedTaskIds.length)} / {formatNumber(TODAY_TASKS.length)}{' '}
              {t('completedTasks')}
            </span>
          </div>
          <ul className="space-y-2.5">
            {TODAY_TASKS.map((task) => {
              const done = state.completedTaskIds.includes(task.id);
              return (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    className={`w-full text-start p-3.5 rounded-xl border transition flex items-start gap-3 ${
                      done
                        ? 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-800 opacity-75'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-primary-500'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border ${
                        done
                          ? 'bg-primary-700 border-primary-700 text-white'
                          : 'border-slate-300 dark:border-slate-600'
                      }`}
                    >
                      {done && <Icon name="check" className="w-3.5 h-3.5" />}
                    </span>
                    <div className="flex-1">
                      <div className={`text-sm font-semibold ${done ? 'line-through' : ''}`}>
                        {task.title[lang]}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {task.subject[lang]} • {formatNumber(task.durationMins)} {t('minutesUnit')}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Tilt3DCard>

        <Tilt3DCard className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold">{t('weakTopics')}</h2>
            <Icon name="alert" className="w-5 h-5 text-accent-500" />
          </div>
          <ul className="space-y-3">
            {WEAK_TOPICS.map((item) => (
              <li
                key={item.id}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold">{item.topic[lang]}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {item.subject[lang]}
                    </div>
                  </div>
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                      item.urgent
                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                    }`}
                  >
                    {item.urgent ? t('highPriority') : t('mediumPriority')}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <ProgressBar
                    percent={item.confidence}
                    colorClass={item.urgent ? 'bg-rose-500' : 'bg-accent-500'}
                  />
                  <span className="text-xs font-bold shrink-0">
                    {formatPercent(item.confidence)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </Tilt3DCard>
      </div>

      <Tilt3DCard className="p-5 space-y-4">
        <h2 className="text-base font-bold">{t('subjectProgress')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {DEMO_SUBJECTS.map((sub) => {
            const pct = (sub.completedTopics / sub.totalTopics) * 100;
            return (
              <div
                key={sub.id}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs font-bold text-primary-700 dark:text-primary-400">
                  <span>{sub.code}</span>
                  <span>{formatPercent(pct)}</span>
                </div>
                <div className="text-sm font-bold">{sub.name[lang]}</div>
                <ProgressBar percent={pct} colorClass={sub.colorClass} />
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {formatNumber(sub.completedTopics)} / {formatNumber(sub.totalTopics)}
                </div>
              </div>
            );
          })}
        </div>
      </Tilt3DCard>
    </div>
  );
};
