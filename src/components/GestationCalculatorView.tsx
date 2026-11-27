import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  Calendar,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Circle,
  HeartPulse,
  MessageCircle,
  Copy,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  X,
} from 'lucide-react';
import { useI18n } from '../lib/i18n';
import type { PageView } from '../lib/router';
import { SafeImage } from './SafeImage';

interface GestationCalculatorViewProps {
  onNavigate: (page: PageView) => void;
}

type GestationAnimalId = 'sheep' | 'cattle' | 'goat' | 'camel';

interface GestationMilestone {
  dayPercent: number;
  titleAr: string;
  titleEn: string;
  category: 'vet' | 'nutrition' | 'care';
  descAr: string;
  descEn: string;
}

interface GestationSpeciesSpec {
  id: GestationAnimalId;
  nameAr: string;
  nameEn: string;
  shortLabelAr: string;
  shortLabelEn: string;
  subNameAr: string;
  subNameEn: string;
  descAr: string;
  descEn: string;
  rangeLabelAr: string;
  rangeLabelEn: string;
  heroTipAr: string;
  heroTipEn: string;
  gestationDays: number;
  minDays: number;
  maxDays: number;
  milestones: GestationMilestone[];
  advice: {
    ruleAr: string;
    ruleEn: string;
    warningSignAr: string;
    warningSignEn: string;
    colostrumTipAr: string;
    colostrumTipEn: string;
  };
}

const GESTATION_HERO_PHOTO = '/assets/aistudio/image_20a37f9a.png';

const ARABIC_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const ARABIC_SHORT_MONTHS = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

const ARABIC_WEEKDAYS = [
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

const ARABIC_CALENDAR_DAYS = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const ENGLISH_CALENDAR_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const ENGLISH_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const SAUDI_GESTATION_SPECS: Record<GestationAnimalId, GestationSpeciesSpec> = {
  sheep: {
    id: 'sheep',
    nameAr: 'النعاج والأغنام',
    nameEn: 'Ewes & Sheep',
    shortLabelAr: 'النعاج / الأغنام',
    shortLabelEn: 'Ewes / Sheep',
    subNameAr: 'متوسط 148 يوماً (~5 أشهر)',
    subNameEn: 'Avg 148 days (~5 months)',
    descAr: 'النعيمي، النجدي، الحري، والسواكني',
    descEn: 'Naimi, Najdi, Harri & Sawakni',
    rangeLabelAr: '144 - 153 يوم',
    rangeLabelEn: '144 - 153 days',
    heroTipAr: 'تلقيح الأمهات قبل 4 أسابيع',
    heroTipEn: 'Vaccinate ewes 4 weeks pre-birth',
    gestationDays: 148,
    minDays: 144,
    maxDays: 153,
    milestones: [
      {
        dayPercent: 30,
        titleAr: 'تأكيد الحمل وفحص السونار',
        titleEn: 'Pregnancy Ultrasound Scan',
        category: 'vet',
        descAr: 'إمكانية كشف الأجنة بالموجات فوق الصوتية وتحديد التوائم لعزل الأمهات الحوامل.',
        descEn: 'Ultrasound scan to confirm pregnancy, detect twins, and group pregnant ewes.',
      },
      {
        dayPercent: 65,
        titleAr: 'تعديل التغذية والفيتامينات',
        titleEn: 'Nutrition & Vitamin Boost',
        category: 'nutrition',
        descAr: 'دعم النعجة بالأملاح المعدنية والفيتامينات ورفع طاقة العليقة تدريجياً.',
        descEn: 'Supplement ewes with trace minerals and gradually raise ration energy.',
      },
      {
        dayPercent: 80,
        titleAr: 'تلقيح التسمم المعوي (دموي ومعوي)',
        titleEn: 'Enterotoxemia Booster Shot',
        category: 'vet',
        descAr: 'تلقيح الأم قبل 4 إلى 6 أسابيع من الولادة لنقل المناعة للحملان في حليب اللبأ.',
        descEn: 'Vaccinate 4–6 weeks before lambing to pass immunity through colostrum.',
      },
      {
        dayPercent: 95,
        titleAr: 'عزل النعجة في شبك الولادة',
        titleEn: 'Move to Clean Lambing Pen',
        category: 'care',
        descAr: 'توفير فرشة نظيفة وجافة، مياه شرب معتدلة، ومراقبة دورية لعلامات المخاض.',
        descEn: 'Prepare dry bedding, clean water, and close monitoring for labor signs.',
      },
    ],
    advice: {
      ruleAr:
        'احرص على إعطاء جرعة تطعيم التسمم المعوي للأم قبل شهر من الوضع، وقدّم اللبأ الدافئ للحمل في أول ساعتين.',
      ruleEn:
        'Administer the clostridial booster 4 weeks prior to lambing and ensure warm colostrum within 2 hours.',
      warningSignAr: 'نزول السائل المخاطي، امتلاء الضرع بالحليب، وانفصال النعجة عن القطيع.',
      warningSignEn: 'Mucus discharge, full udder, restlessness, and isolating from the flock.',
      colostrumTipAr:
        'يحتاج الحمل إلى ما لا يقل عن 150-200 مل من اللبأ خلال أول ساعتين لحمايته من النفوق.',
      colostrumTipEn: 'Newborn lambs need 150–200 ml of colostrum within the first 2 hours.',
    },
  },
  cattle: {
    id: 'cattle',
    nameAr: 'الأبقار والحلوب',
    nameEn: 'Cows & Dairy Cattle',
    shortLabelAr: 'الأبقار / الحلوب',
    shortLabelEn: 'Cows / Dairy',
    subNameAr: 'متوسط 283 يوماً (~9 أشهر و10 أيام)',
    subNameEn: 'Avg 283 days (~9 mos 10 days)',
    descAr: 'هولشتاين، البلدي، جيرسي، واللحم',
    descEn: 'Holstein, Local, Jersey & Beef',
    rangeLabelAr: '279 - 290 يوم',
    rangeLabelEn: '279 - 290 days',
    heroTipAr: 'فترة تجفيف 60 يوماً',
    heroTipEn: '60-day dry-off period',
    gestationDays: 283,
    minDays: 279,
    maxDays: 290,
    milestones: [
      {
        dayPercent: 25,
        titleAr: 'تأكيد العشار بالجس أو السونار',
        titleEn: 'Pregnancy Check (Palpation / Scan)',
        category: 'vet',
        descAr: 'الفحص البيطري لتأكيد نجاح التلقيح الصناعي أو الطبيعي وضمان ثبات العشار.',
        descEn: 'Veterinary check to confirm successful breeding and early gestation.',
      },
      {
        dayPercent: 65,
        titleAr: 'بدء فترة التجفيف (إراحة الضرع)',
        titleEn: 'Start Dry-Off Period',
        category: 'care',
        descAr: 'إيقاف الحلب قبل شهرين من الولادة لإراحة الضرع وتجديد أنسجته للموسم القادم.',
        descEn: 'Stop milking 60 days prior to calving for udder tissue regeneration.',
      },
      {
        dayPercent: 85,
        titleAr: 'عليقة التحضير للولادة',
        titleEn: 'Close-Up Transition Ration',
        category: 'nutrition',
        descAr: 'ضبط توازن الكالسيوم والفوسفور في العلف لتفادي حمى الحليب بعد الوضع.',
        descEn: 'Balance calcium & phosphorus intake to prevent milk fever post-calving.',
      },
      {
        dayPercent: 96,
        titleAr: 'مراقبة علامات قرب الولادة',
        titleEn: 'Watch Calving Readiness Signs',
        category: 'care',
        descAr: 'ارتخاء أربطة الحوض، انتفاخ الضرع، وبدء خروج الإفرازات الشفافة.',
        descEn: 'Monitor pelvic ligament relaxation, udder fill, and clear discharge.',
      },
    ],
    advice: {
      ruleAr:
        'فترة تجفيف البقرة (60 يوماً قبل الولادة) أساسية لمنح العجل وزناً قوياً عند الولادة وتفادي حمى النفاس.',
      ruleEn:
        'A proper 60-day dry period is critical for strong calf birth weight and preventing milk fever.',
      warningSignAr:
        'ارتخاء جانبي قاعدة الذيل (أربطة الحوض) ونزول البطن للأسفل مع امتلاء الحلمات.',
      warningSignEn: 'Tailhead ligament relaxation, dropped belly, and full teats.',
      colostrumTipAr:
        'العجل المولود يجب أن يشرب 3 إلى 4 لترات من اللبأ عالي الجودة في الساعات الأربع الأولى.',
      colostrumTipEn: 'Newborn calves require 3–4 liters of quality colostrum in the first 4 hours.',
    },
  },
  goat: {
    id: 'goat',
    nameAr: 'الماعز والماعز الحلوب',
    nameEn: 'Does & Dairy Goats',
    shortLabelAr: 'الماعز / الجديان',
    shortLabelEn: 'Goats / Does',
    subNameAr: 'متوسط 150 يوماً (5 أشهر)',
    subNameEn: 'Avg 150 days (5 months)',
    descAr: 'العارضي، الشامي، الحجازي، والجبلي',
    descEn: 'Ardhi, Shami, Hijazi & Mountain',
    rangeLabelAr: '146 - 155 يوم',
    rangeLabelEn: '146 - 155 days',
    heroTipAr: 'تجهيز مكان جاف ودافئ',
    heroTipEn: 'Warm, draft-free kidding pen',
    gestationDays: 150,
    minDays: 146,
    maxDays: 155,
    milestones: [
      {
        dayPercent: 35,
        titleAr: 'تثبيت الأجنة وتجنب النطاح',
        titleEn: 'Prevent Crowding & Butting',
        category: 'care',
        descAr: 'حماية العنز الحامل من التدافع والنطاح وضيق الممرات في الحظيرة.',
        descEn: 'Protect pregnant does from crowding, narrow gates, and dominant goats.',
      },
      {
        dayPercent: 70,
        titleAr: 'زيادة تركيز الطاقة بالعلف',
        titleEn: 'Increase Ration Energy',
        category: 'nutrition',
        descAr: 'نمو الجديان السريع في الثلث الأخير يتطلب حبوباً مجروشة وأملاحاً كافية.',
        descEn: 'Support rapid fetal growth with balanced grains and trace minerals.',
      },
      {
        dayPercent: 85,
        titleAr: 'جرعة مضاد الطفيليات والتحصينات',
        titleEn: 'Deworming & Pre-Birth Shots',
        category: 'vet',
        descAr: 'تطهير الأم من الطفيليات والتحصين قبل الولادة لضمان حليب غني بالمناعة.',
        descEn: 'Ensure parasite control and booster vaccines for antibody-rich colostrum.',
      },
      {
        dayPercent: 96,
        titleAr: 'تجهيز مكان الولادة المعقم',
        titleEn: 'Sanitize Kidding Pen',
        category: 'care',
        descAr: 'تطهير الشبك بفرشة جافة ونظيفة وتجهيز مطهر اليود للسرة.',
        descEn: 'Prepare sanitized dry bedding and navel iodine dip ahead of kidding.',
      },
    ],
    advice: {
      ruleAr:
        'الماعز حساس للبرد والرطوبة؛ جهز مكاناً دافئاً وجافاً لوضع الجديان حديثة الولادة لتجنب الالتهاب الرئوي.',
      ruleEn:
        'Kids are sensitive to cold and moisture; ensure a warm, dry kidding pen to prevent chills.',
      warningSignAr: 'قلق العنز والحفر بالقوائم الأمامية، امتلاء الحلمات، وبدء الصوت الخافت.',
      warningSignEn: 'Pawing bedding, udder distension, and soft vocalizations.',
      colostrumTipAr:
        'تأكد من فتح حلمتي الضرع يدوياً من الشمع قبل السماح للجدي بالرضاعة الأولى.',
      colostrumTipEn: 'Clear the waxy teat plug by hand before the kid latches for colostrum.',
    },
  },
  camel: {
    id: 'camel',
    nameAr: 'النوق والإبل الأصيلة',
    nameEn: 'Saudi She-Camels',
    shortLabelAr: 'الإبل / النوق',
    shortLabelEn: 'Camels / Naqa',
    subNameAr: 'متوسط 385 يوماً (~12 شهراً ونصف)',
    subNameEn: 'Avg 385 days (~12.5 months)',
    descAr: 'المجاهيم، المغاتير، الشعل، والصفر',
    descEn: 'Majaheem, Maghateer, Shual & Sufr',
    rangeLabelAr: '370 - 400 يوم',
    rangeLabelEn: '370 - 400 days',
    heroTipAr: 'عزل الملقّحة ودعم السيلينيوم',
    heroTipEn: 'Isolate & supplement selenium',
    gestationDays: 385,
    minDays: 370,
    maxDays: 400,
    milestones: [
      {
        dayPercent: 18,
        titleAr: 'تأكيد اللقاح والعشار (الشايل / السونار)',
        titleEn: 'Confirm Pregnancy & Isolate from Bulls',
        category: 'vet',
        descAr: 'التأكد من ثبات اللقاح وعزل الناقة المعشّر عن الفحول لتجنب الإجهاض أو المطاردة.',
        descEn: 'Confirm pregnancy and separate pregnant camels from bulls to avoid stress.',
      },
      {
        dayPercent: 55,
        titleAr: 'دعم الأملاح وفيتامين E والسيلينيوم',
        titleEn: 'Minerals & Vitamin E / Selenium',
        category: 'nutrition',
        descAr: 'تزويد الناقة بالأملاح المعدنية ومضادات الأكسدة لحماية الحوار من مرض الوهن.',
        descEn: 'Provide trace minerals and selenium to prevent white muscle disease in calves.',
      },
      {
        dayPercent: 85,
        titleAr: 'رفع طاقة العليقة وتقليل المسافات',
        titleEn: 'Boost Late-Stage Diet & Rest',
        category: 'nutrition',
        descAr: 'دعم الناقة بالبرسيم والشعير والتمر وتقليل التنقلات الطويلة في الأشهر الأخيرة.',
        descEn: 'Increase alfalfa, barley, and rest while avoiding long-distance herding.',
      },
      {
        dayPercent: 96,
        titleAr: 'التجهيز لموعد الولادة ومراقبة الحوار',
        titleEn: 'Birth Prep & Calf Area Check',
        category: 'care',
        descAr: 'مراقبة ارتخاء عضلات الورك وانفصال الناقة عن الذود، وتجهيز رمل نظيف ودافئ.',
        descEn: 'Watch pelvic softening and herd separation; prepare clean dry sand bedding.',
      },
    ],
    advice: {
      ruleAr:
        'الناقة تلد غالباً في مكان هادئ بعيداً عن الذود؛ مراقبتها في الأسبوع الأخير تضمن سلامة الحوار وتسهيل رضاعته للباء.',
      ruleEn:
        'She-camels seek quiet spots away from the herd to calve; close observation ensures timely colostrum intake.',
      warningSignAr:
        'تغيّر طباع الناقة، انفصالها عن الذود، ارتخاء جانبي الذيل، وامتلاء الضرع باللبأ.',
      warningSignEn: 'Separating from the herd, relaxed tailhead ligaments, and swollen udder.',
      colostrumTipAr:
        'رضاعة الحوار للباء خلال أول 3 ساعات ضرورية جداً لمنحه المناعة وحمايته من إسهال الحيران.',
      colostrumTipEn: 'Newborn camel calves need colostrum within 3 hours for passive immunity.',
    },
  },
};

const SPECIES_ORDER: GestationAnimalId[] = ['sheep', 'cattle', 'goat', 'camel'];

function formatDateFull(date: Date, isEn: boolean): string {
  if (isEn) {
    return `${ENGLISH_MONTHS[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
  }
  return `${date.getDate()} ${ARABIC_MONTHS[date.getMonth()]} ${date.getFullYear()}`;
}

function formatDateShort(date: Date, isEn: boolean): string {
  if (isEn) {
    return `${ENGLISH_MONTHS[date.getMonth()].slice(0, 3)} ${date.getDate()}`;
  }
  return `${date.getDate()} ${ARABIC_SHORT_MONTHS[date.getMonth()]}`;
}

function formatWeekday(date: Date, isEn: boolean): string {
  if (isEn) {
    return date.toLocaleDateString('en-US', { weekday: 'long' });
  }
  return ARABIC_WEEKDAYS[date.getDay()];
}

function toIsoDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function GestationAnimalIcon({
  kind,
  className = 'w-7 h-7 sm:w-8 sm:h-8',
}: {
  kind: GestationAnimalId;
  className?: string;
}) {
  if (kind === 'sheep') {
    return (
      <svg viewBox="0 0 512 512" fill="currentColor" className={className} aria-hidden="true">
        <path d="M392.8 107.5c9.3 5.3 25.8 9.3 40 9.2 7.7-.1 14.6-1.2 19.5-3.2 5-1.8 6.9-4.9 8.9-8.8-9.2-6.08-22.1-12.27-31.8-12.87-14.9.53-28.8 8.13-36.6 15.67zm-253 20.2c-1.7 5.5-7.9 8.1-13 5.4-26.5-14.5-50.46-6.9-67.71 8.7-35.93 32.6-45.13 87.3-32.47 145.7 7.31 33.6 18.99 53 41.29 62.8 0 .1.1.1.15.1 2.22 1 4.21 1.9 6.09 2.8l4.61-22c1.02-4.9 5.8-8 10.66-7s7.98 5.8 6.96 10.7l-23.5 112c4.79 7.2 16.4 1.2 21.3-1.2l38.12-106.5c10.8-9.4 21.2-19 28.7-29.2 6.6-9.1 10.4-18.4 10.6-23.5.2-5 4.4-8.9 9.4-8.7 5 .2 9 4.6 8.6 9.6-.6 11.2-6.2 22.4-14 33.2-7.3 10-16.7 19.6-27.2 27.2l-3.3 8.9c6.9 8.7 13.4 13.8 19.6 16.8 8.8 4.1 17.7 4.6 28.5 3.3 16.4-1.9 34.6-12.9 43.5-37.2 2.8-7.7 13.6-8 16.8-.5 7.7 21.2 36.1 32.6 55.1 24l-3.9-23.3c-.8-4.9 2.5-9.6 7.4-10.4 4.9-.9 9.6 2.5 10.4 7.4l17.6 105.9c9.2 6.3 14.5 2.4 19.9-4.4l-13.8-114.4c-.7-5.3 3.3-10 8.6-10.2 4.8-.2 8.8 3.3 9.3 8l4.3 35.7c5.1-1.2 9.1-2.5 12.4-5 4.3-3.2 8.5-8.7 12.1-21.5 1.7-6 9-8.5 14.1-4.7 13.6 8.3 27.4-1.8 35.6-12.2 12.9-16.5 14.7-42.4 13.2-69.2-2.1.3-4.2.5-6.3.6-8.8.5-17.9-.9-25.7-4.4-12.4-7-22-18.4-28.2-28.9-3.9-6.8-7.3-13.7-10.5-20-5.4 9.9-11 23.1-19.2 25-12.5 2.1-23.9-3.7-29.8-12.7-5.9-8.9-7.4-20.2-4.8-31.1 2.7-11.7 9.8-38.3 22.6-56.1 2.2-2.9 4.5-5.3 6.8-7.4-7.5-3.1-16.2-3.8-22.9-3.8-5.8 0-13.5 1.8-19.7 5-6.2 3.3-10.7 7.8-12.2 11.8-3.2 8.5-15.5 7.5-17.3-1.3-3.8-22.78-53.9-17.8-65.6 2-3.8 7-14.1 5.9-16.5-1.7-8.1-22.61-62.7-21.3-66.7 5.9zm345-1.5c1.7 16.4 3.5 32.2 4.2 45.6 1.8 6.5 6 18.9 8.7 7.3.9-4.1.8-11-.4-18.6-.1-7.1-14.5-47.3-12.5-34.3zm-112.7-2.5c-11.9 15-19.2 37.4-23.3 53.7-.6 5.8-.6 12.6 2.3 17.1 2.3 3.4 4.8 5.2 9.4 5 5.8-9.4 12.1-19.8 15.6-28.2-1.2-7.9-2.8-19.9-3.6-31.4-.4-5.8-.6-11.2-.4-16.2zm94.4 2.4c-2.4 1.6-4.8 3.1-7.5 4.1-7.8 3.2-16.8 4.4-26 4.5-14.8.1-30.2-2.7-42.9-8.4 0 3.6.1 7.7.4 12.3.9 12.6 3 27.2 4 33.5 10.5 16.6 19.9 44.4 36.8 52.5 5.8 2 11.9 3.1 17.2 2.9 6-.4 10.6-2.6 11.5-3.7 3.5-8 5.9-15.2 7.3-22.3 2.1-10.9 3.4-23.3 3.6-31.6.3-6.4-.6-13.3-1.1-18.7-1.4 4.1-5.7 6.6-10 5.9-4.3-.7-7.5-4.4-7.5-8.8 0-5.1 4.2-9.2 9.3-9 3 0 5.8 1.7 7.4 4.3-.9-6.1-1.4-12-2.5-17.5zm-58.3 16.5c4.9.2 8.7 4.2 8.7 9 0 5-4 9-9 9-4.9 0-9-4-9-9s4.2-9.1 9.3-9zm47.5 48.3c3.7-.1 6.5 1.9 6.5 6.2 0 7.8-5.8 15-12.7 19l-1-23.1c2.5-1.4 5-2.1 7.2-2.1zm-24.1 2c1.8-.1 3.9.4 5.8 1.3l3.8 22.5c-6-3.7-15.4-3.6-16.5-16.1-.5-5.2 2.8-7.7 6.9-7.7zm-30.9 164.2c-3.7 5.1-7.6 9.1-12.6 12.1l16.6 62c7.6 1.5 15.9 1 19.2-5.1zm-241.2 33.7l1.5 46.8c7.9 7.9 12.9 4.8 19.7-3l-3.7-39.5c-6.3-.9-12.6-2.2-17.5-4.3z" />
      </svg>
    );
  }
  if (kind === 'goat') {
    return (
      <svg viewBox="0 0 512 512" fill="currentColor" className={className} aria-hidden="true">
        <path d="M273 459l7.79-20 6.21 20 5.79-23.33-4.25-48c-7.76 7.94-17.54 17.85-29.74 30.27zm38.5-380.86a115.06 115.06 0 0 0-21.13-19.6c-17.315-11.88-35.418-18.913-55.08-22.14-18.751-3.067-37.99-2.743-56.33.12A203.86 203.86 0 0 0 133 49.42a184.2 184.2 0 0 0-29.62 15.36c-12.304 8.597-10.431 6.828.95 1.82a179.6 179.6 0 0 1 30.9-10c50.427-4.832 98.41-7.579 134.17 27.17a80 80 0 0 1 12.28 16c4.714 8.06 7.805 16.877 9.66 25.59l45.69 2.84c-5.032-17.752-15.256-37.574-25.53-50.06zm50.05 26.63c-8.531-13.217-18.495-25.428-29.66-34.88a78.24 78.24 0 0 0-15.79-10.38c2.67 2.68 5.22 5.45 7.61 8.32a138.13 138.13 0 0 1 9.13 12.11l.1.14.09.14c9.772 15.14 17.164 33.862 20.78 49.15l22.19 1.3a253.49 253.49 0 0 0-14.43-25.91zm29.89 43l70 179.4-11.82 28.37-65.77-37.94-8 13.86 67.56 39-4.327 5.754L394.12 372l-65.33-31.47a42.41 42.41 0 0 0-9.29-1.43c-5.71 0-9.52 2.06-12.71 6.62-2.53 3.61-78.5 80.52-147.64 150.28H16V243.73l92.85 3.85 96.61-33.26 10.13-11a214.71 214.71 0 0 1 38 24.27 18.57 18.57 0 0 0 11.61 3.93c13.792-1.574 22.025-9.12 32.83-17.83-3.267-21.244-6.724-43.71-9.56-62.1-6.463-2.155-12.926-4.308-19.39-6.46l4.39-4.78zm-37.25 65.02c-4.024-14.705-20.114-19.427-30.58-18.14-3.073.432-6.167 1.427-8.77 2.68.868 3.09 2.17 7.87 3.79 10.35 6.527 9.211 17.348 13.898 27.64 12.51 3.967-.672 8.94-3.676 7.92-7.4zm61.63 105.47l19 20 11.6-11-19-20zM475 172.99s-40.54-27.8-57-1.2l11.25 28.83zM294 382.05l13.4 22.28-.4-35.64c-3.29 3.45-7.53 7.82-12.95 13.36zm-30.6-167c5.858 1.872 17.61-6.048 17.33-8.01l-6.67-43.33-28-9.31c-17.65-2.861-58.224-4.989-67.27 9.28 39.596 39.732 39.526 16.87 84.61 51.37zm127.08 172.89c-15.313-7.704-30.838-14.996-46.28-22.44 5.153 29.387 10.895 58.672 15.75 88.11l25.26 37.33-2.6-34L400 469.61v-28.67l10.19-41.95 6.67-11.05z" />
      </svg>
    );
  }
  if (kind === 'camel') {
    return (
      <svg
        viewBox="0 0 512 512"
        fill="currentColor"
        fillRule="evenodd"
        className={className}
        aria-hidden="true"
      >
        <path d="M401 104c-8-14-22-12-24 2-2 11-10 18-13 28-4 13-1 30 7 41 3 4 4 9 0 21-7 22-17 41-29 49-13 8-26-5-34-28-9-26-17-58-34-80-17-22-41-33-69-31-31 2-56 20-73 48-15 24-26 53-35 76-15 6-26 23-29 45-3 22-5 44-8 60l15 5c5-18 9-42 12-62 2-12 6-19 11-23 3 23 11 45 20 65l8 119h23l5-102c9 2 18 2 28 2l13 100h23l-5-101c22-2 45-9 63-20 8 36 10 81 12 121h23l1-125c7 30 14 73 20 125h22c-3-47-6-101-13-141 12-5 24-13 33-24 21-25 32-58 37-87 16 1 32 4 44-1 14-6 17-19 10-29-6-9-19-16-34-21-5-12-13-16-22-16-4 0-6 1-8 3zm17 20a7 7 0 1 1 0 14 7 7 0 0 1 0-14z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 512 512" fill="currentColor" className={className} aria-hidden="true">
      <path d="M468.958 108.958c-27.507 2.08-48.997 7.94-71.375 22.572-5.333-2.214-12.62-17.738-16-16-11.82 6.08-14.892 19.555-4.916 32.817l-59.084 9.916c-24.776 3.341-49.567 4.838-74.187 5.334 1.326 3.832 2.96 7.636 4.812 10.05 5.219 6.802 20.323 6.21 21.07 14.75 1.935 22.098-24.876 47.415-47.056 47.057-15.401-.248-17.017-28.762-31.604-33.713-19.097-6.482-41.62 18.77-59.699 9.832-15.267-7.547-24.992-39.8-27.836-50.41-10.213-.127-20.327-.142-30.316.035-12.564.366-22.902 5.645-29.408 14.239-8.676 11.458-11.652 26.658-13.254 42.925-1.78 18.057 6.147 53.007 5.517 70.282-.504 13.85-7.493 11.87-11.912 18.888-13.52 21.47 8.894 20.83 17.014 5.56 12.482-23.473 4.253-63.11 7.195-92.974 1.855-35.76 10.597-23.937 15.664-24.588-4.2 13.065-6.21 30.962-7 51.334 6.895-2.342 36.498-11.6 42.73-.174 6.872 12.598-27.802 22.016-23.878 35.819 2.464 8.666 22.95 2.378 24.582 11.238 3.322 18.035-32.13 38.713-42.236 44.209.812 23.329 1.564 45.567 1.238 65.086H88.91c-4.234-16.543-12.038-49.944-4.06-55.084 21.425-18.091 29.836-37.484 42.732-56.428 8.755 2.556 16.92 4.787 24.782 6.672 3.553.972 7.244 1.771 10.984 2.44 24.859 4.967 61.553 5.678 90.783-.172 3.76 34.12 7.263 68.452 4.602 102.572h28.957c-12.375-26.902-4.263-65.044 13.892-86.27l44.934-33.462c24.881-16.384 42.93-37.996 55.982-63.38 30.402 3.413 57.086 3.29 77.192-.786l12.84-19.55c-24.257-17.857-43.3-36.585-62.948-58.13 10.063-14.533 25.027-22.765 39.375-32.506zm-39.375 54.572a8 8 0 1 1 0 16 8 8 0 0 1 0-16zM366.2 183.481c5.029 9.822-26.17 10.808-24.933 21.772.998 8.847 22.204 3.839 23.53 12.643 3.818 25.373-28.44 53.805-54.08 54.78-14.262.544-34.902-14.06-32.308-28.093 2.605-14.092 34.551-1.657 40.383-14.748 4.724-10.603-18.352-22.01-12.992-32.307 6.264-12.032 30.364-22.553 41.934-22.646 11.57-.093 15.606 3.347 18.466 8.6zm-26.585 126.346l-34.707 23.96 6.464 69.255h34.414c-11.783-22.454-15.58-55.506-6.171-93.215zm-204.561 1.41c-6.047 12.184-14.147 21.97-22.174 31.242 5.97 3.235 11.648 5.414 17.154 6.614 11.218 2.443 21.636.333 29.948-4.408 10.056-5.737 17.521-14.452 24.115-23.368-14.615-.869-32.96-2.962-49.043-10.08zm24.252 52c-8.737 2.585-17.452 3.7-25.566 2.96 5.167 12.624 10.45 24.152 15.824 36.845h28.306c-10.393-18.48-16.148-29.285-18.564-39.805z" />
    </svg>
  );
}

function StepHeading({
  step,
  title,
  subtitle,
}: {
  step: number;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="flex items-start gap-3 min-w-0">
      <div
        aria-hidden="true"
        className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[var(--color-green)] text-[#F4C569] font-extrabold text-sm sm:text-base flex items-center justify-center shrink-0 shadow-xs"
      >
        {step}
      </div>
      <div className="min-w-0">
        <h2 className="font-display text-base sm:text-lg font-extrabold text-[var(--color-ink)] leading-snug">
          {title}
        </h2>
        {subtitle && (
          <p className="text-[11.5px] sm:text-xs text-[var(--color-muted)] mt-0.5 leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function GestationCalculatorView({ onNavigate }: GestationCalculatorViewProps) {
  const { lang, dir } = useI18n();
  const isEn = lang === 'en';
  const ArrowIcon = dir === 'rtl' ? ArrowLeft : ArrowRight;

  const [animalId, setAnimalId] = useState<GestationAnimalId>('sheep');
  const [gestationDays, setGestationDays] = useState<number>(148);
  const [advancedOpen, setAdvancedOpen] = useState<boolean>(false);
  const [signsModalOpen, setSignsModalOpen] = useState<boolean>(false);
  const [copiedReport, setCopiedReport] = useState<boolean>(false);

  const [breedingDateStr, setBreedingDateStr] = useState<string>(() => toIsoDateString(new Date()));
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const [viewMonth, setViewMonth] = useState<number>(() => new Date().getMonth());
  const [viewYear, setViewYear] = useState<number>(() => new Date().getFullYear());

  const spec = SAUDI_GESTATION_SPECS[animalId];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSignsModalOpen(false);
        setCalendarOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const parsedParts = useMemo(() => {
    if (!breedingDateStr) return { year: viewYear, month: viewMonth, day: 1 };
    const [y, m, d] = breedingDateStr.split('-').map(Number);
    return { year: y || viewYear, month: (m || 1) - 1, day: d || 1 };
  }, [breedingDateStr, viewYear, viewMonth]);

  const formattedBreedingDate = useMemo(() => {
    if (!breedingDateStr) return '';
    const parts = breedingDateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return breedingDateStr;
    const d = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
    if (isNaN(d.getTime())) return breedingDateStr;
    return `${formatWeekday(d, isEn)}، ${formatDateFull(d, isEn)}`;
  }, [breedingDateStr, isEn]);

  const calendarCells = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const prevMonthLastDay = new Date(viewYear, viewMonth, 0).getDate();
    const today = new Date();
    const isTodayMonth = today.getFullYear() === viewYear && today.getMonth() === viewMonth;

    const cells: Array<{
      day: number;
      isCurrentMonth: boolean;
      isSelected: boolean;
      isToday: boolean;
      prev?: boolean;
      next?: boolean;
    }> = [];

    for (let i = firstDayOfWeek - 1; i >= 0; i--) {
      cells.push({
        day: prevMonthLastDay - i,
        isCurrentMonth: false,
        isSelected: false,
        isToday: false,
        prev: true,
      });
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected =
        parsedParts.year === viewYear && parsedParts.month === viewMonth && parsedParts.day === day;
      const isToday = isTodayMonth && today.getDate() === day;
      cells.push({
        day,
        isCurrentMonth: true,
        isSelected,
        isToday,
      });
    }
    const rem = 7 - (cells.length % 7);
    if (rem < 7) {
      for (let day = 1; day <= rem; day++) {
        cells.push({
          day,
          isCurrentMonth: false,
          isSelected: false,
          isToday: false,
          next: true,
        });
      }
    }
    return cells;
  }, [viewYear, viewMonth, parsedParts]);

  const applyDaysAgo = (daysAgo: number) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    setBreedingDateStr(toIsoDateString(d));
    setViewMonth(d.getMonth());
    setViewYear(d.getFullYear());
  };

  const handleSelectCell = (cell: { day: number; prev?: boolean; next?: boolean }) => {
    let targetYear = viewYear;
    let targetMonth = viewMonth;
    if (cell.prev) {
      if (viewMonth === 0) {
        targetMonth = 11;
        targetYear -= 1;
      } else {
        targetMonth -= 1;
      }
    } else if (cell.next) {
      if (viewMonth === 11) {
        targetMonth = 0;
        targetYear += 1;
      } else {
        targetMonth += 1;
      }
    }
    const mm = String(targetMonth + 1).padStart(2, '0');
    const dd = String(cell.day).padStart(2, '0');
    setBreedingDateStr(`${targetYear}-${mm}-${dd}`);
    setViewMonth(targetMonth);
    setViewYear(targetYear);
    setCalendarOpen(false);
  };

  const handleReset = () => {
    applyDaysAgo(0);
    setGestationDays(spec.gestationDays);
    setCalendarOpen(false);
  };

  const stepGestation = (delta: number) => {
    setGestationDays((prev) =>
      Math.min(spec.maxDays + 10, Math.max(spec.minDays - 10, prev + delta))
    );
  };

  const sliderPct = Math.min(
    100,
    Math.max(0, ((gestationDays - spec.minDays) / (spec.maxDays - spec.minDays || 1)) * 100)
  );

  const calc = useMemo(() => {
    if (!breedingDateStr) return null;
    const parts = breedingDateStr.split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return null;
    const breedDate = new Date(parts[0], parts[1] - 1, parts[2], 12, 0, 0);
    if (isNaN(breedDate.getTime())) return null;

    const currentGestation = gestationDays || spec.gestationDays;

    const dueDate = new Date(breedDate);
    dueDate.setDate(dueDate.getDate() + currentGestation);

    const minDate = new Date(breedDate);
    minDate.setDate(minDate.getDate() + spec.minDays);

    const maxDate = new Date(breedDate);
    maxDate.setDate(maxDate.getDate() + spec.maxDays);

    const prepDate = new Date(dueDate);
    prepDate.setDate(prepDate.getDate() - 7);

    const now = new Date();
    const todayNoon = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 12, 0, 0);
    const daysPassed = Math.max(
      0,
      Math.round((todayNoon.getTime() - breedDate.getTime()) / 86400000)
    );
    const rawRemaining = currentGestation - daysPassed;
    const daysRemaining = Math.max(0, rawRemaining);
    const progressPercent = Math.min(100, Math.max(0, Math.round((daysPassed / currentGestation) * 100)));

    let trimesterName = isEn
      ? 'First Trimester (Embryo Implantation)'
      : 'الثلث الأول (تثبيت الأجنة)';
    let trimesterDesc = isEn
      ? 'Sensitive stage to prevent crowding, physical stress, and ensure healthy attachment.'
      : 'مرحلة حساسة لتفادي الإجهاد والتدافع والتأكد من استقرار الحمل.';

    if (progressPercent > 66) {
      trimesterName = isEn
        ? 'Third Trimester (Rapid Growth & Prep)'
        : 'الثلث الأخير (النمو السريع والتحضير)';
      trimesterDesc = isEn
        ? 'Over 70% of fetal weight forms now; concentrated nutrition and vaccinations are critical.'
        : 'أكثر من 70% من وزن الجنين يتكون الآن؛ التغذية المركزة والتحصين ضروريان.';
    } else if (progressPercent > 33) {
      trimesterName = isEn
        ? 'Second Trimester (Organ Development)'
        : 'الثلث الثاني (تطور الأعضاء والحركة)';
      trimesterDesc = isEn
        ? 'Steady growth phase; maintain balanced rations and calm daily movement.'
        : 'مرحلة نمو هادئة ومستقرة؛ التغذية المتوازنة والمشي الخفيف.';
    }

    let foundNext = false;
    const milestones = spec.milestones.map((m) => {
      const mDate = new Date(breedDate);
      const dayNumber = Math.round((m.dayPercent / 100) * currentGestation);
      mDate.setDate(mDate.getDate() + dayNumber);
      const isPast = daysPassed >= dayNumber;
      const isNext = !isPast && !foundNext;
      if (isNext) foundNext = true;

      return {
        ...m,
        dateFormatted: formatDateFull(mDate, isEn),
        dayNumber,
        isPast,
        isNext,
        daysUntil: dayNumber - daysPassed,
      };
    });

    return {
      dueDateFormatted: formatDateFull(dueDate, isEn),
      dueDateDayOfWeek: formatWeekday(dueDate, isEn),
      minDateFormatted: formatDateShort(minDate, isEn),
      maxDateFormatted: formatDateFull(maxDate, isEn),
      prepDateFormatted: formatDateShort(prepDate, isEn),
      daysPassed,
      daysRemaining,
      isOverdue: rawRemaining < 0,
      overdueDays: Math.abs(rawRemaining),
      progressPercent,
      trimesterName,
      trimesterDesc,
      milestones,
      currentGestation,
    };
  }, [breedingDateStr, gestationDays, spec, isEn]);

  const reportText = useMemo(() => {
    if (!calc) return '';
    if (isEn) {
      return [
        `Mirbah — Livestock Gestation Report`,
        `Species: ${spec.nameEn}`,
        `Breeding Date: ${formattedBreedingDate}`,
        `Standard Gestation: ${calc.currentGestation} days (${spec.subNameEn})`,
        `----------------------------------`,
        `Expected Due Date: ${calc.dueDateDayOfWeek}, ${calc.dueDateFormatted}`,
        `Delivery Window: ${calc.minDateFormatted} – ${calc.maxDateFormatted}`,
        `Countdown: ${calc.daysRemaining} days remaining (${calc.progressPercent}% elapsed)`,
        `Isolation & Birth Prep: From ${calc.prepDateFormatted}`,
        `Vet Advice: ${spec.advice.ruleEn}`,
      ].join('\n');
    }
    return [
      `تقرير متابعة الحمل وموعد الولادة — منصة مِرباح:`,
      `• الصنف: ${spec.nameAr}`,
      `• تاريخ التلقيح / وثوب الفحل: ${formattedBreedingDate}`,
      `• مدة الحمل القياسية: ${calc.currentGestation} يوماً (${spec.subNameAr})`,
      `----------------------------------`,
      `• تاريخ الولادة الأرجح: ${calc.dueDateDayOfWeek}، ${calc.dueDateFormatted}`,
      `• نافذة الولادة المحتملة: بين ${calc.minDateFormatted} و ${calc.maxDateFormatted}`,
      `• المتبقي على الولادة: ${calc.daysRemaining} يوماً (مضى: ${calc.daysPassed} يوماً • ${calc.progressPercent}%)`,
      `• مرحلة الحمل: ${calc.trimesterName}`,
      `• موعد عزل الأم وتجهيز مكان الولادة: ابتداءً من ${calc.prepDateFormatted}`,
      `• توصية بيطرية: ${spec.advice.ruleAr}`,
    ].join('\n');
  }, [calc, spec, formattedBreedingDate, isEn]);

  const whatsappHref = useMemo(
    () => `https://api.whatsapp.com/send?text=${encodeURIComponent(reportText)}`,
    [reportText]
  );

  const handleCopyReport = async () => {
    if (!reportText) return;
    try {
      await navigator.clipboard.writeText(reportText);
      setCopiedReport(true);
      window.setTimeout(() => setCopiedReport(false), 2500);
    } catch {
      // Ignore clipboard permission errors silently
    }
  };

  const trackDir = isEn ? 'to right' : 'to left';

  return (
    <div
      dir={dir}
      className="min-h-screen flex flex-col bg-[var(--color-canvas)] text-[var(--color-ink)] pb-24 lg:pb-16 transition-colors"
    >
      {/* Open-Canvas Hero Banner matching attached breeder photo & Mirbah emerald/gold palette */}
      <header
        aria-labelledby="gestation-calculator-heading"
        className="relative overflow-hidden bg-gradient-to-b from-[var(--color-canvas)] via-[var(--color-cream)]/65 to-[var(--color-cream)] dark:from-[#0C1914] dark:via-[#10251D] dark:to-[#132C22] border-b border-[var(--color-border)] py-5 sm:py-8 min-[980px]:py-10 min-h-0 sm:min-h-[230px] min-[980px]:min-h-[255px] flex flex-col justify-center"
      >
        <div className="pointer-events-none absolute -top-24 right-1/4 h-[320px] w-[320px] rounded-full bg-[var(--color-gold)]/12 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-16 left-1/3 h-[240px] w-[240px] rounded-full bg-[var(--color-green)]/12 blur-3xl" />

        {/* Masked Left/Right Breeder & Sheep Background Photo */}
        <div
          className={`pointer-events-none absolute top-0 h-full w-[85%] sm:w-[65%] min-[980px]:w-[52%] max-w-[680px] overflow-hidden select-none ${
            isEn ? 'right-0' : 'left-0'
          }`}
          style={{
            WebkitMaskImage: isEn
              ? 'linear-gradient(to left, black 0%, black 52%, transparent 95%), radial-gradient(ellipse 95% 85% at 80% 50%, black 50%, transparent 95%)'
              : 'linear-gradient(to right, black 0%, black 52%, transparent 95%), radial-gradient(ellipse 95% 85% at 20% 50%, black 50%, transparent 95%)',
            maskImage: isEn
              ? 'linear-gradient(to left, black 0%, black 52%, transparent 95%), radial-gradient(ellipse 95% 85% at 80% 50%, black 50%, transparent 95%)'
              : 'linear-gradient(to right, black 0%, black 52%, transparent 95%), radial-gradient(ellipse 95% 85% at 20% 50%, black 50%, transparent 95%)',
            WebkitMaskComposite: 'destination-in',
            maskComposite: 'intersect',
          }}
        >
          <SafeImage
            src={GESTATION_HERO_PHOTO}
            alt={
              isEn
                ? 'Saudi Livestock Gestation & Due Date Calculator - Mirbah'
                : 'حاسبة مدة الحمل وموعد الولادة للمواشي - منصة مِرباح'
            }
            className={`w-full h-full object-cover object-[24%_20%] opacity-25 min-[980px]:opacity-95 dark:opacity-35 dark:min-[980px]:opacity-65 contrast-105 saturate-105 ${
              isEn ? '-scale-x-100' : ''
            }`}
          />
          <div className="absolute inset-0 bg-[var(--color-cream)]/75 dark:bg-[#10251D]/80 min-[980px]:hidden" />
          <div
            className={`absolute inset-0 ${
              isEn
                ? 'bg-gradient-to-l from-transparent via-[var(--color-cream)]/45 to-[var(--color-cream)] dark:via-[#10251D]/55 dark:to-[#10251D]'
                : 'bg-gradient-to-r from-transparent via-[var(--color-cream)]/45 to-[var(--color-cream)] dark:via-[#10251D]/55 dark:to-[#10251D]'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-cream)]/90 dark:from-[#132C22]/90 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--color-canvas)]/80 dark:from-[#0C1914]/80 via-transparent to-transparent" />
        </div>

        {/* Hero Content */}
        <div className="relative z-[1] mx-auto flex max-w-[1104px] w-full flex-col gap-2.5 sm:gap-3 px-4">
          <nav
            className="flex flex-wrap items-center gap-1.5 text-[12px] sm:text-[12.5px] text-[var(--color-muted)]"
            aria-label={isEn ? 'Breadcrumb' : 'مسار الصفحة'}
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="transition hover:text-[var(--color-ink)] font-medium cursor-pointer"
            >
              {isEn ? 'Home' : 'الرئيسية'}
            </button>
            <span className="opacity-50">/</span>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="transition hover:text-[var(--color-ink)] font-medium cursor-pointer"
            >
              {isEn ? 'Our Tools' : 'أدواتنا'}
            </button>
            <span className="opacity-50">/</span>
            <span className="font-semibold text-[var(--color-ink)]" aria-current="page">
              {isEn ? 'Gestation & Due Date Calculator' : 'حاسبة الحمل وموعد الولادة'}
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
            <div className="flex flex-col gap-1.5 sm:gap-2 min-[980px]:max-w-[620px]">
              <h1
                id="gestation-calculator-heading"
                className="font-display text-[20px] sm:text-[30px] min-[980px]:text-[35px] font-extrabold leading-snug sm:leading-[1.25] text-[var(--color-ink)] tracking-normal"
              >
                {isEn ? 'Livestock ' : 'حاسبة مدة الحمل '}
                <span className="text-[var(--color-green-ink)] dark:text-[#F4C569]">
                  {isEn ? 'Gestation & Due Date Calculator' : 'وموعد الولادة للمواشي'}
                </span>
              </h1>
              <p className="text-[12px] sm:text-[14.5px] leading-relaxed text-[var(--color-muted)] font-normal">
                {isEn
                  ? 'Accurate veterinary tracking for ewes, cattle, goats, and she-camels with immunization schedules, ultrasound milestones, and birth prep dates.'
                  : 'تحديد بيطري دقيق لموعد ولادة النعاج، الأبقار، الماعز والإبل مع جدول زمني للتحصينات والفحوصات وتجهيز الأم والمولود الجديد.'}
              </p>
            </div>

            <div className="self-start lg:self-center shrink-0">
              <button
                type="button"
                onClick={() => setSignsModalOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-surface-warm)] border border-[var(--color-gold)]/45 text-[11.5px] sm:text-xs font-bold text-[var(--color-ink)] hover:text-[var(--color-green-ink)] transition-all shadow-xs cursor-pointer"
              >
                <HeartPulse
                  size={14}
                  className="text-[var(--color-gold-hover)] dark:text-[var(--color-gold)] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {isEn ? 'Birth Readiness Guide' : 'دليل علامات اقتراب الولادة'}
                </span>
              </button>
            </div>
          </div>

          <div className="mt-0.5 hidden min-[980px]:flex items-center gap-3 text-[12.5px] text-[var(--color-muted)]">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-[var(--color-green-ink)] tabular-nums" dir="ltr">
                4
              </span>
              <span>{isEn ? 'Certified Saudi livestock species' : 'أصناف ولادة معتمدة'}</span>
            </div>
            <span className="h-3.5 w-px bg-[var(--color-border)]" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[var(--color-ink)]">
                {isEn ? 'Advanced veterinary standards' : 'معايير بيطرية متقدمة'}
              </span>
              <span>{isEn ? 'Stage-by-stage care' : 'متابعة مراحل الحمل'}</span>
            </div>
            <span className="h-3.5 w-px bg-[var(--color-border)]" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <span>{isEn ? 'Field estimation accuracy' : 'دقة التقدير الميداني'}</span>
              <span className="font-extrabold text-[var(--color-green-ink)] tabular-nums" dir="ltr">
                98%
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main 2-Column Interactive Layout */}
      <div className="max-w-[1104px] mx-auto w-full px-4 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start justify-center">
          {/* Main Left/Right Flow Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Step 1: Species Selection */}
            <div className="bg-[var(--color-surface)] rounded-3xl p-4 sm:p-6 border border-[var(--color-border)] shadow-sm">
              <div className="mb-5">
                <StepHeading
                  step={1}
                  title={isEn ? 'Pregnant Species' : 'الحيوان الحامل'}
                  subtitle={
                    isEn
                      ? 'Gestation length & veterinary schedule per species'
                      : 'مدة الحمل وجدول الرعاية لكل صنف'
                  }
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5 justify-items-stretch">
                {SPECIES_ORDER.map((key) => {
                  const item = SAUDI_GESTATION_SPECS[key];
                  const selected = animalId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setAnimalId(item.id);
                        setGestationDays(item.gestationDays);
                      }}
                      className={`group relative flex flex-col items-center justify-center gap-2 sm:gap-0 w-full py-3 px-2 sm:pt-4 sm:pb-3.5 sm:px-3 rounded-2xl border text-center transition-all duration-200 cursor-pointer select-none ${
                        selected
                          ? 'bg-[var(--color-cream)] border-2 border-[var(--color-gold)] shadow-sm ring-2 ring-[var(--color-gold)]/15'
                          : 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-ink)] hover:border-[var(--color-gold)]/60 hover:bg-[var(--color-canvas)] shadow-xs hover:shadow-sm'
                      }`}
                    >
                      <div
                        className={`w-10 h-10 sm:w-16 sm:h-16 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-105 shrink-0 ${
                          selected
                            ? 'bg-[var(--color-green)] text-white shadow-md ring-4 ring-[var(--color-gold)]/25'
                            : 'bg-[var(--color-cream)] text-[#0E2F1A] dark:text-[#E8F2EC] group-hover:bg-[var(--color-gold-soft)] group-hover:text-[var(--color-green)]'
                        }`}
                      >
                        <GestationAnimalIcon kind={item.id} />
                      </div>
                      <span
                        className={`mt-0 sm:mt-3.5 text-center text-[13px] font-bold leading-normal sm:leading-none whitespace-nowrap ${
                          selected
                            ? 'text-[var(--color-green-ink)] font-extrabold'
                            : 'text-[var(--color-ink)]'
                        }`}
                      >
                        {isEn ? item.shortLabelEn : item.shortLabelAr}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Breeding Date & Gestation Days */}
            <div className="bg-[var(--color-surface)] rounded-3xl p-4 sm:p-6 border border-[var(--color-border)] shadow-sm">
              <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5">
                <StepHeading
                  step={2}
                  title={isEn ? 'Breeding Date & Duration' : 'تاريخ التلقيح ومدة الحمل'}
                  subtitle={
                    isEn
                      ? 'Natural mating or artificial insemination date'
                      : 'تاريخ وثوب الفحل أو التلقيح الاصطناعي'
                  }
                />
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label={isEn ? 'Reset' : 'إعادة ضبط'}
                  title={isEn ? 'Reset' : 'إعادة ضبط'}
                  className="shrink-0 whitespace-nowrap inline-flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 py-1.5 text-[11px] text-[var(--color-muted)] hover:text-[var(--color-green-ink)] hover:border-[var(--color-gold)] font-semibold transition-colors cursor-pointer"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span className="hidden sm:inline">{isEn ? 'Reset' : 'إعادة ضبط'}</span>
                </button>
              </div>

              <div className="space-y-4">
                {/* ① Interactive Date Picker + Quick Shortcuts */}
                <div className="rounded-2xl border-[1.5px] border-[var(--color-border)] bg-[var(--color-canvas)]/55 p-4 sm:p-5 shadow-xs hover:border-[var(--color-gold)]/55 transition-all">
                  <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-[var(--color-ink)] mb-2.5">
                    <span className="w-5 h-5 rounded-full bg-[var(--color-gold-soft)] text-[var(--color-gold-hover)] dark:text-[var(--color-gold)] text-xs font-extrabold flex items-center justify-center shrink-0">
                      1
                    </span>
                    <span>
                      {isEn
                        ? 'Breeding / Insemination Date'
                        : 'تاريخ وثوب الفحل أو التلقيح الاصطناعي'}
                    </span>
                    <span className="text-[var(--color-gold)] text-xs">*</span>
                  </label>

                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setCalendarOpen((prev) => !prev)}
                      className={`w-full min-h-[52px] rounded-xl border-[1.5px] px-4 py-3 flex items-center justify-between text-start transition-all cursor-pointer select-none ${
                        calendarOpen
                          ? 'border-[var(--color-gold)] bg-[var(--color-cream)] ring-[3px] ring-[var(--color-gold)]/15'
                          : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-gold)]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors shrink-0 ${
                            calendarOpen
                              ? 'bg-[var(--color-green)] text-white'
                              : 'bg-[var(--color-gold-soft)] text-[var(--color-gold-hover)] dark:text-[var(--color-gold)]'
                          }`}
                        >
                          <Calendar size={18} strokeWidth={2.2} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[11px] font-bold text-[var(--color-muted)] block leading-none mb-1">
                            {isEn ? 'Recorded Breeding Date' : 'تاريخ التلقيح المسجل'}
                          </span>
                          <span className="text-sm sm:text-base font-extrabold text-[var(--color-ink)] tracking-tight block truncate">
                            {formattedBreedingDate || (isEn ? 'Choose date' : 'اختر التاريخ')}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          dir="ltr"
                          className="hidden sm:inline-flex text-xs font-semibold px-2.5 py-1 rounded-lg bg-[var(--color-canvas)] border border-[var(--color-border)] text-[var(--color-ink)] tabular-nums"
                        >
                          {breedingDateStr.replace(/-/g, '/')}
                        </span>
                        {calendarOpen ? (
                          <ChevronUp size={18} className="text-[var(--color-gold)] shrink-0" />
                        ) : (
                          <ChevronDown size={18} className="text-[var(--color-muted)] shrink-0" />
                        )}
                      </div>
                    </button>

                    {calendarOpen && (
                      <div className="mt-3 p-4 sm:p-5 rounded-2xl bg-[var(--color-surface)] border-[1.5px] border-[var(--color-gold)]/45 shadow-lg">
                        <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--color-border)]">
                          <button
                            type="button"
                            onClick={() => {
                              if (viewMonth === 0) {
                                setViewMonth(11);
                                setViewYear((y) => y - 1);
                              } else {
                                setViewMonth((m) => m - 1);
                              }
                            }}
                            title={isEn ? 'Previous Month' : 'الشهر السابق'}
                            aria-label={isEn ? 'Previous Month' : 'الشهر السابق'}
                            className="w-8 h-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] hover:bg-[var(--color-cream)] hover:border-[var(--color-gold)] text-[var(--color-ink)] flex items-center justify-center transition-all cursor-pointer"
                          >
                            {isEn ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
                          </button>
                          <div className="text-center">
                            <span className="text-sm sm:text-base font-extrabold text-[var(--color-ink)]">
                              {isEn ? ENGLISH_MONTHS[viewMonth] : ARABIC_MONTHS[viewMonth]}{' '}
                              {viewYear}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (viewMonth === 11) {
                                setViewMonth(0);
                                setViewYear((y) => y + 1);
                              } else {
                                setViewMonth((m) => m + 1);
                              }
                            }}
                            title={isEn ? 'Next Month' : 'الشهر القادم'}
                            aria-label={isEn ? 'Next Month' : 'الشهر القادم'}
                            className="w-8 h-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] hover:bg-[var(--color-cream)] hover:border-[var(--color-gold)] text-[var(--color-ink)] flex items-center justify-center transition-all cursor-pointer"
                          >
                            {isEn ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                          </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center mb-2">
                          {(isEn ? ENGLISH_CALENDAR_DAYS : ARABIC_CALENDAR_DAYS).map((d) => (
                            <span
                              key={d}
                              className="text-[11px] font-semibold text-[var(--color-muted)] py-1"
                            >
                              {d}
                            </span>
                          ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center">
                          {calendarCells.map((cell, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => handleSelectCell(cell)}
                              className={`h-9 sm:h-10 rounded-xl text-xs sm:text-sm font-semibold tabular-nums transition-all flex items-center justify-center cursor-pointer select-none ${
                                cell.isSelected
                                  ? 'bg-[var(--color-green)] text-white shadow-sm ring-2 ring-[var(--color-gold)]/45 font-extrabold scale-105'
                                  : cell.isCurrentMonth
                                  ? cell.isToday
                                    ? 'bg-[var(--color-gold-soft)] text-[var(--color-green-ink)] font-bold border border-[var(--color-gold)]/45 hover:bg-[var(--color-green)] hover:text-white'
                                    : 'text-[var(--color-ink)] hover:bg-[var(--color-cream)]'
                                  : 'text-[var(--color-muted)]/40 hover:text-[var(--color-muted)]'
                              }`}
                            >
                              {cell.day}
                            </button>
                          ))}
                        </div>

                        <div className="mt-4 pt-3 border-t border-[var(--color-border)] flex items-center justify-between text-xs">
                          <button
                            type="button"
                            onClick={() => {
                              applyDaysAgo(0);
                              setCalendarOpen(false);
                            }}
                            className="font-bold text-[var(--color-green-ink)] hover:underline cursor-pointer"
                          >
                            {isEn
                              ? `Today (${new Date().getDate()} ${ENGLISH_MONTHS[new Date().getMonth()].slice(0, 3)})`
                              : `اليوم (${new Date().getDate()} ${ARABIC_MONTHS[new Date().getMonth()]})`}
                          </button>
                          <button
                            type="button"
                            onClick={() => setCalendarOpen(false)}
                            className="px-3 py-1 rounded-lg bg-[var(--color-cream)] hover:bg-[var(--color-cream-hover)] text-[var(--color-ink)] font-bold cursor-pointer transition-colors"
                          >
                            {isEn ? 'Close' : 'إغلاق'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Quick Shortcuts */}
                  <div className="mt-3 pt-2.5 border-t border-[var(--color-border)]">
                    <div className="flex items-center justify-between mb-2 px-0.5">
                      <span className="text-[11.5px] font-bold text-[var(--color-ink)] flex items-center gap-1.5">
                        <Sparkles size={13} className="text-[var(--color-gold)]" aria-hidden="true" />
                        <span>
                          {isEn ? 'Quick Breeding Date Shortcuts' : 'اختصارات سريعة لتاريخ التلقيح'}
                        </span>
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { labelAr: 'اليوم', labelEn: 'Today', days: 0 },
                        { labelAr: 'قبل أسبوع', labelEn: '1 Week Ago', days: 7 },
                        { labelAr: 'قبل شهر', labelEn: '1 Month Ago', days: 30 },
                      ].map((s) => (
                        <button
                          key={s.days}
                          type="button"
                          onClick={() => applyDaysAgo(s.days)}
                          className="w-full py-2 px-1 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-cream)] border border-[var(--color-border)] hover:border-[var(--color-gold)] text-xs font-bold text-[var(--color-ink)] hover:text-[var(--color-green-ink)] text-center transition-all cursor-pointer shadow-2xs active:scale-95 whitespace-nowrap"
                        >
                          {isEn ? s.labelEn : s.labelAr}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* ② Gestation Duration Advanced Adjustment */}
                <div className="rounded-2xl border-[1.5px] border-[var(--color-border)] bg-[var(--color-canvas)]/55 p-3.5 sm:p-5 shadow-xs transition-all">
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-5 h-5 rounded-full bg-[var(--color-gold-soft)] text-[var(--color-gold-hover)] dark:text-[var(--color-gold)] text-xs font-extrabold flex items-center justify-center shrink-0">
                        2
                      </span>
                      <div className="min-w-0">
                        <span className="text-xs sm:text-sm font-bold text-[var(--color-ink)] block truncate">
                          {isEn ? 'Gestation Duration: ' : 'مدة الحمل: '}
                          <strong className="text-[var(--color-green-ink)] dark:text-[#F4C569] font-extrabold tabular-nums">
                            {gestationDays} {isEn ? 'days' : 'يوماً'}
                          </strong>
                        </span>
                        <span className="text-[11px] text-[var(--color-muted)] font-medium block leading-snug mt-0.5">
                          {isEn ? spec.subNameEn : spec.subNameAr}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setAdvancedOpen((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--color-surface)] hover:bg-[var(--color-cream)] border border-[var(--color-border)] text-[var(--color-ink)] text-xs font-bold transition-all cursor-pointer shrink-0"
                    >
                      <span>
                        {isEn ? 'Adjust' : 'تعديل'}
                        <span className="hidden sm:inline">
                          {isEn ? ' Advanced' : ' متقدم'}
                        </span>
                      </span>
                      {advancedOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                  </div>

                  {advancedOpen && (
                    <div className="mt-4 pt-3.5 border-t border-[var(--color-border)]">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-semibold text-[var(--color-muted)]">
                          {isEn
                            ? 'Manually customize gestation days'
                            : 'تخصيص عدد أيام الحمل يدوياً'}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => stepGestation(-1)}
                            title={isEn ? 'Decrease 1 day' : 'إنقاص يوم'}
                            aria-label={isEn ? 'Decrease 1 day' : 'إنقاص يوم'}
                            className="w-8 h-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-cream)] hover:border-[var(--color-gold)] text-[var(--color-ink)] font-bold flex items-center justify-center transition-all cursor-pointer active:scale-95"
                          >
                            <Minus size={13} strokeWidth={2.5} />
                          </button>
                          <button
                            type="button"
                            onClick={() => stepGestation(1)}
                            title={isEn ? 'Increase 1 day' : 'زيادة يوم'}
                            aria-label={isEn ? 'Increase 1 day' : 'زيادة يوم'}
                            className="w-8 h-8 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] hover:bg-[var(--color-cream)] hover:border-[var(--color-gold)] text-[var(--color-ink)] font-bold flex items-center justify-center transition-all cursor-pointer active:scale-95"
                          >
                            <Plus size={13} strokeWidth={2.5} />
                          </button>
                        </div>
                      </div>

                      <div className="relative mb-3">
                        <input
                          id="input-gestation-days"
                          type="number"
                          inputMode="decimal"
                          min={spec.minDays - 10}
                          max={spec.maxDays + 10}
                          value={gestationDays}
                          onChange={(e) =>
                            setGestationDays(parseInt(e.target.value, 10) || spec.gestationDays)
                          }
                          className="min-h-[46px] w-full rounded-xl border-[1.5px] border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-base font-bold tabular-nums text-[var(--color-ink)] transition-colors focus:border-[var(--color-gold)] focus:ring-[3px] focus:ring-[var(--color-gold)]/15 focus:outline-none pe-20 shadow-xs"
                        />
                        <span className="pointer-events-none absolute inset-y-0 end-4 flex items-center text-sm font-bold text-[var(--color-muted)] select-none">
                          {isEn ? 'days' : 'يوم'}
                        </span>
                      </div>

                      <input
                        type="range"
                        min={spec.minDays}
                        max={spec.maxDays}
                        step={1}
                        value={Math.min(spec.maxDays, Math.max(spec.minDays, gestationDays))}
                        onChange={(e) => setGestationDays(Number(e.target.value))}
                        style={
                          {
                            background: `linear-gradient(${trackDir}, var(--color-gold) 0%, var(--color-gold) ${sliderPct}%, var(--color-border) ${sliderPct}%, var(--color-border) 100%)`,
                            '--slider-accent': 'var(--color-gold)',
                          } as CSSProperties
                        }
                        className="souq-range-slider w-full"
                        aria-label={isEn ? 'Gestation days slider' : 'شريط تحديد أيام الحمل'}
                      />

                      <div className="flex justify-between items-center text-[11px] font-semibold text-[var(--color-muted)] mt-2 px-1 select-none">
                        <span className="tabular-nums">
                          {isEn ? `Min: ${spec.minDays} d` : `الأدنى: ${spec.minDays} يوم`}
                        </span>
                        <button
                          type="button"
                          onClick={() => setGestationDays(spec.gestationDays)}
                          className="text-[var(--color-green-ink)] hover:underline font-bold cursor-pointer"
                        >
                          {isEn
                            ? `Reset default (${spec.gestationDays} d)`
                            : `استعادة الافتراضي (${spec.gestationDays} يوم)`}
                        </button>
                        <span className="tabular-nums">
                          {isEn ? `Max: ${spec.maxDays} d` : `الأقصى: ${spec.maxDays} يوم`}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Step 3: Trimester Progress & Veterinary Milestone Timeline */}
            {calc && (
              <div className="bg-[var(--color-surface)] rounded-3xl p-4 sm:p-6 border border-[var(--color-border)] shadow-sm">
                <div className="flex items-start justify-between gap-3 mb-4 sm:mb-5">
                  <StepHeading
                    step={3}
                    title={
                      isEn
                        ? 'Gestation Stages & Veterinary Timeline'
                        : 'مراحل الحمل والجدول البيطري'
                    }
                  />
                  <span className="text-xs font-extrabold text-[var(--color-green-ink)] dark:text-[#F4C569] tabular-nums shrink-0 whitespace-nowrap pt-1">
                    {calc.progressPercent}% {isEn ? 'elapsed' : 'منقضي'}
                  </span>
                </div>

                {/* Progress Bar Box */}
                <div className="p-3.5 sm:p-4 rounded-2xl bg-[var(--color-canvas)] border border-[var(--color-border)] mb-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs font-bold mb-2">
                    <span className="text-[var(--color-ink)] flex items-center gap-1.5 min-w-0">
                      <Activity
                        size={14}
                        className="text-[var(--color-gold)] shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">{calc.trimesterName}</span>
                    </span>
                    <span className="text-[var(--color-muted)] font-bold text-[11px] sm:text-xs whitespace-nowrap tabular-nums self-start sm:self-auto">
                      {isEn
                        ? `${calc.daysPassed}d elapsed · ${calc.daysRemaining}d left`
                        : `${calc.daysPassed} يوم مضى · ${calc.daysRemaining} يوم متبقي`}
                    </span>
                  </div>
                  <div className="w-full h-3 bg-[var(--color-border)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[var(--color-green)] via-[#2E7D5B] to-[var(--color-gold)] rounded-full transition-all duration-500"
                      style={{ width: `${calc.progressPercent}%` }}
                    />
                  </div>
                  <p className="text-[11px] sm:text-[11.5px] text-[var(--color-muted)] font-medium mt-2 leading-relaxed">
                    {calc.trimesterDesc}
                  </p>
                </div>

                {/* Veterinary Milestones */}
                <div className="space-y-3">
                  {calc.milestones.map((m, i) => {
                    if (m.isNext) {
                      return (
                        <div
                          key={i}
                          className="p-3.5 sm:p-4 rounded-2xl border-2 border-[var(--color-gold)] bg-[var(--color-cream)] shadow-xs ring-2 ring-[var(--color-gold)]/15 relative overflow-hidden transition-all"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2.5">
                            <span className="self-start inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[var(--color-green)] text-[#F4C569] text-[11px] font-extrabold shadow-xs">
                              <Bell size={13} strokeWidth={2.5} aria-hidden="true" />
                              <span>
                                {isEn ? 'Next Required Action ' : 'الإجراء القادم المطلوب '}
                                {m.daysUntil === 0
                                  ? isEn
                                    ? '(Today!)'
                                    : '(اليوم!)'
                                  : isEn
                                  ? `(in ${m.daysUntil} days)`
                                  : `(خلال ${m.daysUntil} يوم)`}
                              </span>
                            </span>
                            <span className="text-xs font-extrabold text-[var(--color-green-ink)] dark:text-[#F4C569] tabular-nums whitespace-nowrap self-start sm:self-auto">
                              {m.dateFormatted} ({isEn ? `Day ${m.dayNumber}` : `اليوم ${m.dayNumber}`})
                            </span>
                          </div>
                          <h3 className="text-sm sm:text-base font-extrabold text-[var(--color-ink)]">
                            {isEn ? m.titleEn : m.titleAr}
                          </h3>
                          <p className="text-xs sm:text-[13px] text-[var(--color-muted)] font-semibold leading-relaxed mt-1.5">
                            {isEn ? m.descEn : m.descAr}
                          </p>
                        </div>
                      );
                    }

                    if (m.isPast) {
                      return (
                        <div
                          key={i}
                          className="p-3.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-canvas)]/70 text-xs transition-all"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-1.5">
                            <span className="text-[var(--color-ink)] font-bold flex items-center gap-1.5 min-w-0">
                              <CheckCircle2
                                size={16}
                                className="text-emerald-600 dark:text-emerald-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="truncate">{isEn ? m.titleEn : m.titleAr}</span>
                            </span>
                            <span className="self-start sm:self-auto text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums whitespace-nowrap shrink-0">
                              {isEn ? `Done ${m.dateFormatted}` : `تم في ${m.dateFormatted}`}
                            </span>
                          </div>
                          <p className="text-[var(--color-muted)] text-xs font-medium leading-relaxed sm:ps-5">
                            {isEn ? m.descEn : m.descAr}
                          </p>
                        </div>
                      );
                    }

                    return (
                      <div
                        key={i}
                        className="p-3.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xs hover:border-[var(--color-gold)]/55 transition-all text-xs"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 mb-1.5">
                          <span className="text-[var(--color-ink)] font-bold flex items-center gap-1.5 min-w-0">
                            <Circle
                              size={15}
                              className="text-[var(--color-muted)]/60 shrink-0"
                              aria-hidden="true"
                            />
                            <span className="truncate">{isEn ? m.titleEn : m.titleAr}</span>
                          </span>
                          <span className="self-start sm:self-auto text-[11px] font-bold text-[var(--color-muted)] tabular-nums whitespace-nowrap shrink-0">
                            {m.dateFormatted} ({isEn ? `Day ${m.dayNumber}` : `اليوم ${m.dayNumber}`})
                          </span>
                        </div>
                        <p className="text-[var(--color-muted)] text-xs sm:text-[12.5px] font-medium leading-relaxed sm:ps-5">
                          {isEn ? m.descEn : m.descAr}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Results Board + Guidance + Recommended Tool (5 cols) */}
          <div id="live-results" className="lg:col-span-5 flex flex-col gap-4 lg:sticky lg:top-6 scroll-mt-24">
            <div className="bg-gradient-to-b from-[#071F11] via-[#0E2F1A] to-[#081B0F] text-white rounded-3xl p-5 sm:p-6 shadow-2xl relative overflow-hidden border border-[#C79A43]/35">
              <div className="pointer-events-none absolute -top-16 -end-16 w-52 h-52 rounded-full bg-[#C79A43]/18 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -start-16 w-52 h-52 rounded-full bg-emerald-500/12 blur-3xl" />

              {/* Header */}
              <div className="relative flex items-center justify-between gap-2 pb-3 border-b border-white/10">
                <span className="text-xs font-bold text-[#F4C569]">
                  {isEn ? 'Instant Field Result' : 'النتيجة الميدانية الفورية'}
                </span>
                <span className="text-xs font-bold text-emerald-200 truncate max-w-[52%]">
                  {isEn ? spec.nameEn : spec.nameAr}
                </span>
              </div>

              {calc ? (
                <div className="space-y-3.5 mt-4 relative">
                  {/* Main Due Date Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.06] border border-white/10 text-center">
                    <span className="text-xs sm:text-[13px] font-semibold text-emerald-200/90 block mb-1">
                      {isEn ? 'Most Likely Delivery Date' : 'التاريخ الأرجح للولادة'}
                    </span>
                    <div className="my-1.5">
                      <div className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                        {calc.dueDateDayOfWeek}
                      </div>
                      <div className="text-3xl sm:text-4xl font-black text-[#F4C569] tracking-tight tabular-nums mt-0.5">
                        {calc.dueDateFormatted}
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-xl bg-black/35 border border-white/10 text-xs font-semibold text-white">
                      <span>{isEn ? 'Countdown:' : 'العد التنازلي:'}</span>
                      <span className="font-bold text-white tabular-nums">
                        {calc.isOverdue
                          ? isEn
                            ? `${calc.overdueDays}d past expected date`
                            : `متأخر ${calc.overdueDays} يوماً عن الموعد`
                          : calc.daysRemaining > 0
                          ? isEn
                            ? `${calc.daysRemaining} days left`
                            : `باقي ${calc.daysRemaining} يوماً`
                          : isEn
                          ? 'Due today!'
                          : 'حان موعد الولادة!'}
                      </span>
                      <span className="text-[#F4C569] font-extrabold tabular-nums">
                        {calc.progressPercent}%
                      </span>
                    </div>
                  </div>

                  {/* Window & Standard Duration */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.06] border border-white/10 text-center flex flex-col justify-between">
                      <span className="text-xs font-semibold text-emerald-200/90 block mb-1">
                        {isEn ? 'Expected Delivery Window' : 'نافذة الولادة المحتملة'}
                      </span>
                      <div className="text-sm sm:text-base font-extrabold my-1 tabular-nums text-white leading-snug">
                        {calc.minDateFormatted} - {calc.maxDateFormatted}
                      </div>
                      <span className="text-[10.5px] text-emerald-200/65 block">
                        {isEn ? 'Veterinary safety range' : 'مجال الأمان البيطري'}
                      </span>
                    </div>

                    <div className="p-3.5 sm:p-4 rounded-2xl bg-white/[0.06] border border-white/10 text-center flex flex-col justify-between">
                      <span className="text-xs font-semibold text-emerald-200/90 block mb-1">
                        {isEn ? 'Standard Gestation' : 'مدة الحمل القياسية'}
                      </span>
                      <div className="text-2xl sm:text-[26px] font-black my-1 tabular-nums text-[#F4C569]">
                        {calc.currentGestation}{' '}
                        <span className="text-xs font-normal text-emerald-200">
                          {isEn ? 'days' : 'يوم'}
                        </span>
                      </div>
                      <span className="text-[10.5px] text-emerald-200/65 block truncate">
                        {isEn ? spec.subNameEn : spec.subNameAr}
                      </span>
                    </div>
                  </div>

                  {/* Intensive Monitoring & Prep Box */}
                  <div className="p-4 rounded-2xl bg-white/[0.05] border border-[#C79A43]/45 relative overflow-hidden">
                    <div className="flex items-center justify-between text-xs font-semibold mb-1 gap-2">
                      <span className="flex items-center gap-1.5 text-[#F4C569]">
                        <Bell size={14} aria-hidden="true" />
                        <span>
                          {isEn
                            ? 'Start Close Monitoring & Isolation'
                            : 'موعد بدء المراقبة المكثفة والعزل'}
                        </span>
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-200 shrink-0">
                        {isEn ? '7 days prior' : 'قبل 7 أيام'}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between mt-1.5 gap-2">
                      <div className="text-xl sm:text-2xl font-black text-white tabular-nums">
                        {isEn ? `From ${calc.prepDateFormatted}` : `ابتداءً من ${calc.prepDateFormatted}`}
                      </div>
                      <span className="text-[11px] text-emerald-100 font-semibold shrink-0">
                        {isEn ? 'Prep Birth Pen' : 'تجهيز شبك الولادة'}
                      </span>
                    </div>

                    <p className="mt-2 pt-2 border-t border-white/10 text-[10.5px] text-emerald-100/80 leading-normal">
                      {isEn
                        ? 'Prepare a warm sheltered pen with dry bedding, iodine navel antiseptic, and monitor labor signs.'
                        : 'تجهيز مكان دافئ ونظيف، فرشة جافة، مطهر اليود للسرة، ومراقبة علامات المخاض.'}
                    </p>
                  </div>

                  {/* Share via WhatsApp & Copy Report */}
                  <div className="pt-1.5 flex items-center gap-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-[48px] py-3 px-4 rounded-2xl bg-[#C79A43] hover:bg-[#D7AA52] text-[#0B231A] text-xs sm:text-sm font-extrabold transition-all shadow-md flex items-center justify-center gap-2 active:scale-[0.98] select-none"
                    >
                      <MessageCircle size={17} strokeWidth={2.3} aria-hidden="true" />
                      <span>{isEn ? 'Share via WhatsApp' : 'مشاركة التقرير عبر واتساب'}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyReport}
                      title={
                        copiedReport
                          ? isEn
                            ? 'Report copied!'
                            : 'تم نسخ التقرير!'
                          : isEn
                          ? 'Copy full report'
                          : 'نسخ نص التقرير للحافظة'
                      }
                      aria-label={isEn ? 'Copy report' : 'نسخ التقرير'}
                      className={`w-12 h-12 min-w-[48px] rounded-2xl flex items-center justify-center transition-all cursor-pointer active:scale-95 border shrink-0 ${
                        copiedReport
                          ? 'bg-emerald-600 border-emerald-500 text-white'
                          : 'bg-white/10 hover:bg-white/20 text-white border-white/15'
                      }`}
                    >
                      {copiedReport ? <Check size={18} strokeWidth={3} /> : <Copy size={18} strokeWidth={2.2} />}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-emerald-200/70 text-xs sm:text-sm">
                  {isEn
                    ? 'Select a breeding date to calculate due dates and care plan.'
                    : 'حدد تاريخ التلقيح لعرض موعد الولادة وجدول الرعاية الفوري'}
                </div>
              )}
            </div>

            {/* Vet Secret & Colostrum Advice Card */}
            <div className="bg-[var(--color-surface)] rounded-2xl p-4 sm:p-5 border border-[var(--color-border)] shadow-2xs text-xs leading-relaxed">
              <div className="flex items-center gap-2 font-bold text-[var(--color-ink)] mb-1.5">
                <ShieldCheck
                  size={16}
                  className="text-[var(--color-green-ink)] shrink-0"
                  aria-hidden="true"
                />
                <span>
                  {isEn
                    ? 'Accuracy Key & Newborn Safety'
                    : 'سر دقة الحساب وسلامة المولود'}
                </span>
              </div>
              <p className="text-[12px] text-[var(--color-muted)] leading-relaxed">
                {isEn ? spec.advice.ruleEn : spec.advice.ruleAr}
              </p>
              <div className="mt-2.5 pt-2.5 border-t border-[var(--color-border)] grid grid-cols-1 gap-1.5 text-[11px] text-[var(--color-muted)]">
                <div>
                  <strong className="text-[var(--color-ink)]">
                    {isEn ? 'Labor Signs: ' : 'علامات الوضع: '}
                  </strong>
                  <span>{isEn ? spec.advice.warningSignEn : spec.advice.warningSignAr}</span>
                </div>
                <div>
                  <strong className="text-[var(--color-green-ink)]">
                    {isEn ? 'Colostrum Rule: ' : 'قاعدة اللبأ: '}
                  </strong>
                  <span>{isEn ? spec.advice.colostrumTipEn : spec.advice.colostrumTipAr}</span>
                </div>
              </div>
            </div>

            {/* Recommended Next Tool: Livestock Weight Calculator */}
            <button
              type="button"
              onClick={() => onNavigate('weights')}
              className="w-full text-start bg-gradient-to-l from-[var(--color-cream)] to-[var(--color-surface)] hover:border-[var(--color-gold)] border border-[var(--color-border)] rounded-2xl p-4 text-[var(--color-ink)] flex items-center justify-between gap-3 transition-all group shadow-2xs cursor-pointer"
            >
              <div>
                <span className="text-[10.5px] font-bold block text-[var(--color-gold-hover)] dark:text-[var(--color-gold)]">
                  {isEn ? 'Recommended Tool' : 'الأداة الموصى بها'}
                </span>
                <span className="text-xs sm:text-sm font-extrabold block text-[var(--color-ink)] group-hover:text-[var(--color-green-ink)]">
                  {isEn
                    ? 'Smart Livestock Weight & Yield Calculator'
                    : 'حاسبة وزن المواشي والتصافي الذكية'}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-green-ink)] group-hover:bg-[var(--color-green)] group-hover:text-[#F4C569] flex items-center justify-center shrink-0 transition-colors">
                <ArrowIcon size={14} aria-hidden="true" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Slim Mobile Bottom Sticky Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0B231A]/95 backdrop-blur border-t border-[#C79A43]/40 px-4 py-2.5 text-white flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[10px] text-emerald-200/80 leading-none">
            {isEn ? 'Expected Due Date' : 'موعد الولادة المتوقع'}
          </div>
          <div className="font-display text-sm sm:text-base font-extrabold text-[#F4C569] tabular-nums truncate mt-0.5">
            {calc ? calc.dueDateFormatted : '—'}
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          {calc && (
            <span className="text-[11px] text-emerald-100/90 tabular-nums">
              {calc.isOverdue
                ? isEn
                  ? 'Overdue'
                  : 'تجاوز الموعد'
                : isEn
                ? `In ${calc.daysRemaining}d`
                : `بعد ${calc.daysRemaining} يوماً`}
            </span>
          )}
          <a
            href="#live-results"
            className="px-3.5 py-1.5 rounded-xl bg-[#C79A43] text-[#0B231A] text-xs font-extrabold"
          >
            {isEn ? 'Details' : 'عرض النتيجة'}
          </a>
        </div>
      </div>

      {/* Birth Signs & Reception Protocol Modal */}
      {signsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="birth-signs-modal-title"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSignsModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6 space-y-4 shadow-2xl text-[var(--color-ink)] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--color-border)]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[var(--color-cream)] border border-[var(--color-border)] text-[var(--color-green-ink)] flex items-center justify-center">
                  <Stethoscope size={18} aria-hidden="true" />
                </div>
                <div>
                  <h3 id="birth-signs-modal-title" className="font-display text-base sm:text-lg font-extrabold">
                    {isEn ? 'Birth Readiness & Reception Protocol' : 'دليل علامات الولادة والاستقبال'}
                  </h3>
                  <p className="text-[11px] text-[var(--color-muted)]">
                    {isEn
                      ? 'Veterinary protocol for safe delivery & newborn protection'
                      : 'بروتوكول بيطري للتعامل الآمن وحماية المواليد'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label={isEn ? 'Close' : 'إغلاق'}
                onClick={() => setSignsModalOpen(false)}
                className="w-9 h-9 rounded-xl hover:bg-[var(--color-cream)] flex items-center justify-center cursor-pointer"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>

            {/* 4 Saudi Livestock Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
              {SPECIES_ORDER.map((key) => {
                const item = SAUDI_GESTATION_SPECS[key];
                return (
                  <div
                    key={item.id}
                    className="bg-[var(--color-canvas)] rounded-xl p-3 border border-[var(--color-border)] text-center flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-xs font-bold text-[var(--color-ink)] block">
                        {isEn ? item.nameEn : item.nameAr}
                      </span>
                      <span className="text-[10px] text-[var(--color-muted)] block mt-0.5">
                        {isEn ? item.heroTipEn : item.heroTipAr}
                      </span>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-[var(--color-border)]">
                      <span className="text-xs font-extrabold text-[var(--color-green-ink)] dark:text-[#F4C569] block tabular-nums">
                        {isEn ? `${item.gestationDays} days` : `${item.gestationDays} يوماً`}
                      </span>
                      <span className="text-[10px] text-[var(--color-muted)] block font-medium mt-0.5 tabular-nums">
                        {isEn ? item.rangeLabelEn : item.rangeLabelAr}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 4 Golden Rules Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-2xl bg-[var(--color-cream)] border border-[var(--color-gold)]/45">
                <span className="text-xs font-extrabold text-[var(--color-green-ink)] block mb-1">
                  {isEn ? '1. Sanitized Delivery Pen' : '1. شبك الولادة المعقم'}
                </span>
                <p className="text-[11.5px] text-[var(--color-muted)] leading-relaxed">
                  {isEn
                    ? 'Isolate the dam 1 week early in a wide, clean pen with dry bedding protected from cold drafts.'
                    : 'عزل الأنثى قبل أسبوع في مكان واسع ونظيف ومفروش بفرشة جافة ومحمي تماماً من التيارات الهوائية الباردة.'}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[var(--color-canvas)] border border-[var(--color-border)]">
                <span className="text-xs font-extrabold text-[var(--color-ink)] block mb-1">
                  {isEn ? '2. First Colostrum (Liquid Gold)' : '2. الذهب الأبيض (اللبأ)'}
                </span>
                <p className="text-[11.5px] text-[var(--color-muted)] leading-relaxed">
                  {isEn
                    ? 'Colostrum within the first 2 hours is essential to pass natural maternal immunity to the newborn.'
                    : 'رضاعة اللبأ خلال أول ساعتين هي صمام الأمان الأول لتزويد المولود بالمناعة الطبيعية ضد الأمراض.'}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-[var(--color-canvas)] border border-[var(--color-border)]">
                <span className="text-xs font-extrabold text-[var(--color-ink)] block mb-1">
                  {isEn ? '3. Umbilical Cord Disinfection' : '3. تطهير الحبل السري'}
                </span>
                <p className="text-[11.5px] text-[var(--color-muted)] leading-relaxed">
                  {isEn
                    ? 'Dip the umbilical cord immediately in diluted iodine antiseptic to block bacterial infection.'
                    : 'غمس الحبل السري فور الولادة في محلول اليود المخفف يمنع انتقال الجراثيم للدم والتهاب المفاصل.'}
                </p>
              </div>
              <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/35">
                <span className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 block mb-1">
                  {isEn ? '4. Placenta Expulsion Check' : '4. نزول الخلاص (المشيمة)'}
                </span>
                <p className="text-[11.5px] text-[var(--color-muted)] leading-relaxed">
                  {isEn
                    ? 'Verify placenta expulsion within 6–12 hours after birth; call a vet promptly if retained.'
                    : 'مراقبة خروج المشيمة خلال 6 إلى 12 ساعة بعد الولادة؛ في حال احتباسها يجب استدعاء الطبيب البيطري فوراً.'}
                </p>
              </div>
            </div>

            <div className="pt-1 flex justify-end">
              <button
                type="button"
                onClick={() => setSignsModalOpen(false)}
                className="min-h-[40px] px-5 py-2 rounded-xl bg-[var(--color-green)] hover:bg-[var(--color-green-hover)] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <CalendarClock size={14} aria-hidden="true" />
                <span>{isEn ? 'Got It' : 'فهمت البروتوكول'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
