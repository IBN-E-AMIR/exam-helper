import { Lang } from './i18n';

export interface StudyTask {
  id: string;
  title: Record<Lang, string>;
  subject: Record<Lang, string>;
  durationMins: number;
}

export interface WeakTopic {
  id: string;
  topic: Record<Lang, string>;
  subject: Record<Lang, string>;
  confidence: number;
  urgent: boolean;
}

export interface SubjectSummary {
  id: string;
  code: string;
  name: Record<Lang, string>;
  completedTopics: number;
  totalTopics: number;
  colorClass: string;
}

export const TODAY_TASKS: StudyTask[] = [
  {
    id: 'task-1',
    title: {
      en: 'Revise 4+1 Architectural View Model & C4 Diagrams',
      ur: 'فور پلس ون آرکیٹیکچرل ماڈل اور سی فور ڈایاگرامز کی دہرائی',
    },
    subject: {
      en: 'Software Design & Architecture',
      ur: 'سافٹ ویئر ڈیزائن اینڈ آرکیٹیکچر',
    },
    durationMins: 35,
  },
  {
    id: 'task-2',
    title: {
      en: 'Practice ARM Cortex-M Interrupt Vector Table & Timers',
      ur: 'آرم کورٹیکس ایم انٹرپٹ ویکٹر ٹیبل اور ٹائمرز کی مشق',
    },
    subject: {
      en: 'Microcontrollers & Embedded Systems',
      ur: 'مائیکرو کنٹرولرز اور ایمبیڈڈ سسٹمز',
    },
    durationMins: 40,
  },
  {
    id: 'task-3',
    title: {
      en: 'Solve 5 Binary Search Tree & Graph Traversal Problems',
      ur: 'بائنری سرچ ٹری اور گراف ٹریورسل کے ۵ سوالات حل کریں',
    },
    subject: {
      en: 'Data Structures & Algorithms',
      ur: 'ڈیٹا اسٹرکچرز اینڈ الگورتھمز',
    },
    durationMins: 30,
  },
];

export const WEAK_TOPICS: WeakTopic[] = [
  {
    id: 'weak-1',
    topic: {
      en: 'Domain-Driven Design (Aggregates & Bounded Contexts)',
      ur: 'ڈومین ڈریون ڈیزائن (ایگریگیٹس اور باؤنڈڈ کانٹیکسٹس)',
    },
    subject: {
      en: 'Software Design & Architecture',
      ur: 'سافٹ ویئر ڈیزائن اینڈ آرکیٹیکچر',
    },
    confidence: 42,
    urgent: true,
  },
  {
    id: 'weak-2',
    topic: {
      en: 'UART / SPI Serial Communication Timing',
      ur: 'یو آرٹ اور ایس پی آئی سیریل کمیونیکیشن ٹائمنگ',
    },
    subject: {
      en: 'Microcontrollers & Embedded Systems',
      ur: 'مائیکرو کنٹرولرز اور ایمبیڈڈ سسٹمز',
    },
    confidence: 55,
    urgent: true,
  },
  {
    id: 'weak-3',
    topic: {
      en: 'Pipe-and-Filter vs Broker Pattern Trade-offs',
      ur: 'پائپ اینڈ فلٹر بمقابلہ بروکر پیٹرن کا موازنہ',
    },
    subject: {
      en: 'Software Design & Architecture',
      ur: 'سافٹ ویئر ڈیزائن اینڈ آرکیٹیکچر',
    },
    confidence: 64,
    urgent: false,
  },
];

export const DEMO_SUBJECTS: SubjectSummary[] = [
  {
    id: 'sub-sda',
    code: 'SE-301',
    name: {
      en: 'Software Design & Architecture',
      ur: 'سافٹ ویئر ڈیزائن اینڈ آرکیٹیکچر',
    },
    completedTopics: 9,
    totalTopics: 13,
    colorClass: 'bg-primary-600',
  },
  {
    id: 'sub-emb',
    code: 'ES-304',
    name: {
      en: 'Microcontrollers & Embedded Systems',
      ur: 'مائیکرو کنٹرولرز اور ایمبیڈڈ سسٹمز',
    },
    completedTopics: 7,
    totalTopics: 12,
    colorClass: 'bg-accent-500',
  },
  {
    id: 'sub-dsa',
    code: 'CS-302',
    name: {
      en: 'Data Structures & Algorithms',
      ur: 'ڈیٹا اسٹرکچرز اینڈ الگورتھمز',
    },
    completedTopics: 10,
    totalTopics: 12,
    colorClass: 'bg-emerald-600',
  },
];
