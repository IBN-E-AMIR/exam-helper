import React, { createContext, useContext, useEffect } from 'react';
import { useStore } from './store';

export type Lang = 'en' | 'ur';

const en = {
  appName: 'Exam Helper',
  tagline: 'Smart Study & Architecture Companion',
  navDashboard: 'Dashboard',
  navSubjects: 'Subjects',
  navNotes: 'Smart Notes',
  navPapers: 'Paper Generator',
  navViva: 'Viva Master',
  navPlanner: 'Study Planner',
  navProgress: 'Analytics',
  navSettings: 'Settings',
  welcomeBack: 'Welcome back',
  studentMeta: 'SAP ID',
  programLabel: 'BS Embedded Systems • Semester 3',
  daysLeft: 'Days to Finals',
  studyStreak: 'Study Streak',
  daysUnit: 'days',
  studiedToday: 'Studied Today',
  minutesUnit: 'mins',
  todaysPlan: "Today's Study Plan",
  completedTasks: 'completed',
  weakTopics: 'Weak Topics to Revise',
  subjectProgress: 'Subject Progress',
  quickActions: 'Quick Actions',
  actionAddNotes: 'Paste Smart Notes',
  actionMockPaper: 'Generate Mock Paper',
  actionStartViva: 'Practice Viva',
  actionPlanExam: 'Update Study Plan',
  highPriority: 'Needs Focus',
  mediumPriority: 'Review Soon',
  comingSoonTitle: 'Module Scheduled in Next Step',
  comingSoonDesc: 'We are building Exam Helper step by step. This module will be unlocked right after you confirm the current step.',
  backToDashboard: 'Back to Dashboard',
  settingsTitle: 'Preferences & Profile',
  languageLabel: 'Interface Language',
  themeLabel: 'Color Theme',
  lightTheme: 'Light Mode',
  darkTheme: 'Dark Mode',
  studentNameLabel: 'Student Name',
  sapIdLabel: 'SAP ID',
  resetDemoBtn: 'Reset Demo Progress',
  resetDoneMsg: 'Demo data reset!',
  archBadge: '3-Tier Architecture • DDD Ready',
  toggleLangBtn: 'اردو',
} as const;

export type TranslationKey = keyof typeof en;

const ur: Record<TranslationKey, string> = {
  appName: 'امتحانی مددگار',
  tagline: 'ذہین مطالعہ اور سافٹ ویئر آرکیٹیکچر ساتھی',
  navDashboard: 'ڈیش بورڈ',
  navSubjects: 'مضامین',
  navNotes: 'سمارٹ نوٹس',
  navPapers: 'پرچہ ساز',
  navViva: 'زبانی امتحان',
  navPlanner: 'مطالعہ پلانر',
  navProgress: 'کارکردگی',
  navSettings: 'ترتیبات',
  welcomeBack: 'خوش آمدید',
  studentMeta: 'سیپ آئی ڈی',
  programLabel: 'بی ایس ایمبیڈڈ سسٹمز • سمسٹر سوم',
  daysLeft: 'امتحانات میں باقی دن',
  studyStreak: 'مسلسل مطالعہ',
  daysUnit: 'دن',
  studiedToday: 'آج کا مطالعہ',
  minutesUnit: 'منٹ',
  todaysPlan: 'آج کا تعلیمی منصوبہ',
  completedTasks: 'مکمل',
  weakTopics: 'کمزور عنوانات کی دہرائی',
  subjectProgress: 'مضامین کی پیش رفت',
  quickActions: 'فوری اقدامات',
  actionAddNotes: 'سمارٹ نوٹس بنائیں',
  actionMockPaper: 'فرضی پرچہ تیار کریں',
  actionStartViva: 'زبانی امتحان کی مشق',
  actionPlanExam: 'مطالعہ پلان ترتیب دیں',
  highPriority: 'فوری توجہ درکار',
  mediumPriority: 'جلد دہرائیں',
  comingSoonTitle: 'یہ حصہ اگلے مرحلے میں تیار ہوگا',
  comingSoonDesc: 'ہم امتحانی مددگار کو مرحلہ وار بنا رہے ہیں۔ موجودہ مرحلے کی تصدیق کے بعد یہ حصہ فعال کر دیا جائے گا۔',
  backToDashboard: 'ڈیش بورڈ پر واپس جائیں',
  settingsTitle: 'ترتیبات اور پروفائل',
  languageLabel: 'زبان کا انتخاب',
  themeLabel: 'رنگین تھیم',
  lightTheme: 'روشن تھیم',
  darkTheme: 'تاریک تھیم',
  studentNameLabel: 'طالب علم کا نام',
  sapIdLabel: 'سیپ آئی ڈی',
  resetDemoBtn: 'ڈیمو ڈیٹا بحال کریں',
  resetDoneMsg: 'ڈیٹا بحال ہو گیا ہے!',
  archBadge: 'تھری ٹئیر آرکیٹیکچر • ڈی ڈی ڈی',
  toggleLangBtn: 'English',
};

const URDU_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

interface I18nContextValue {
  lang: Lang;
  isRtl: boolean;
  t: (key: TranslationKey) => string;
  formatNumber: (value: number | string) => string;
  formatPercent: (value: number) => string;
  formatCommaList: (items: string[]) => string;
  formatDate: (isoDate: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { state } = useStore();
  const lang = state.lang;
  const isRtl = lang === 'ur';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  const t = (key: TranslationKey): string => (lang === 'ur' ? ur[key] : en[key]);

  const formatNumber = (value: number | string): string => {
    const str = String(value);
    if (lang !== 'ur') return str;
    return str.replace(/\d/g, (d) => URDU_DIGITS[Number(d)]);
  };

  const formatPercent = (value: number): string => {
    const num = formatNumber(Math.round(value));
    return lang === 'ur' ? `${num}٪` : `${num}%`;
  };

  const formatCommaList = (items: string[]): string => {
    return items.join(lang === 'ur' ? '، ' : ', ');
  };

  const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);
    if (lang === 'ur') {
      const formatted = date.toLocaleDateString('ur-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      return formatNumber(formatted);
    }
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <I18nContext.Provider
      value={{ lang, isRtl, t, formatNumber, formatPercent, formatCommaList, formatDate }}
    >
      {children}
    </I18nContext.Provider>
  );
};

export const useI18n = (): I18nContextValue => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
};
