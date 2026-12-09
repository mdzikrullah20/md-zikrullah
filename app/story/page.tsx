'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  ChevronDown,
  Copy,
  Edit3,
  Globe,
  Image as ImageIcon,
  Lock,
  LogOut,
  Plus,
  Quote,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';

export type ReaderLanguage = 'en' | 'hinglish' | 'hi' | 'ur';

export interface StoryTranslation {
  yearOrDate: string;
  chapterTitle: string;
  quote?: string;
  paragraphs: string[];
}

const BUILT_IN_CATEGORIES = [
  'Beginning',
  'Growth',
  'Engineering',
  'Present',
] as const;

export interface StoryMilestone {
  id: string;
  yearOrDate: string;
  chapterTitle: string;
  authorName: string;
  authorRole: string;
  authorAvatar?: string;
  category: string;
  image?: string;
  quote?: string;
  paragraphs: string[];
  translations?: Partial<Record<ReaderLanguage, StoryTranslation>>;
}

const AUTHOR = {
  name: 'Md Zikrullah',
  role: 'Full-Stack Software Engineer',
  // Set your profile image path from public/, e.g. '/images/zikrullah.jpg'
  avatar: '',
};

const ADMIN_PASSCODE = 'my-private-code-123';

const LANGUAGE_OPTIONS: Array<{
  code: ReaderLanguage;
  label: string;
  nativeHint: string;
}> = [
  { code: 'en', label: 'English', nativeHint: 'EN' },
  { code: 'hinglish', label: 'Roman English', nativeHint: 'Hinglish' },
  { code: 'hi', label: 'Hindi', nativeHint: 'हिन्दी' },
  { code: 'ur', label: 'Urdu', nativeHint: 'اردو' },
];
  
const UI_COPY: Record<
  ReaderLanguage,
  {
    heading: string;
    subtitlePrefix: string;
    subtitleSuffix: string;
    readInLabel: string;
    allTab: string;
    categories: Partial<Record<StoryMilestone['category'], string>>;
    addCategoryTab: string;
    categoryNamePlaceholder: string;
    adminBtn: string;
    adminBadge: string;
    addChapterBtn: string;
    exportJsonBtn: string;
    copiedBtn: string;
    logoutBtn: string;
    editBtn: string;
    deleteBtn: string;
    translatingNotice: string;
  }
> = {
  en: {
    heading: 'My Journey',
    subtitlePrefix:
      'From the beginning of my life and first steps into coding to building full-stack software—written by',
    subtitleSuffix: '.',
    readInLabel: 'Read in:',
    allTab: 'All',
    categories: {
      Beginning: 'Beginning',
      Growth: 'Growth',
      Engineering: 'Engineering',
      Present: 'Present',
    },
    addCategoryTab: 'Add tab',
    categoryNamePlaceholder: 'Category name',
    adminBtn: 'Admin',
    adminBadge: 'Admin',
    addChapterBtn: 'Add Chapter',
    exportJsonBtn: 'Export JSON',
    copiedBtn: 'Copied',
    logoutBtn: 'Logout',
    editBtn: 'Edit',
    deleteBtn: 'Delete',
    translatingNotice: 'Translating story chapters...',
  },
  hinglish: {
    heading: 'Mera Safar',
    subtitlePrefix:
      'Zindagi ki shuruaat aur coding ke pehle kadam se lekar full-stack software banane tak ka safar—likha hai',
    subtitleSuffix: ' ne.',
    readInLabel: 'Bhasha:',
    allTab: 'Sabhi',
    categories: {
      Beginning: 'Shuruaat',
      Growth: 'Seekhna & Aage Badhna',
      Engineering: 'Engineering',
      Present: 'Aaj & Aage',
    },
    addCategoryTab: 'Tab jodein',
    categoryNamePlaceholder: 'Category ka naam',
    adminBtn: 'Admin',
    adminBadge: 'Admin',
    addChapterBtn: 'Naya Chapter',
    exportJsonBtn: 'JSON Copy Karein',
    copiedBtn: 'Copy Ho Gaya',
    logoutBtn: 'Logout',
    editBtn: 'Badlein',
    deleteBtn: 'Hatayein',
    translatingNotice: 'Story translate ho rahi hai...',
  },
  hi: {
    heading: 'मेरा सफ़र',
    subtitlePrefix:
      'जीवन की शुरुआत और कोडिंग के पहले कदमों से लेकर फुल-स्टैक सॉफ़्टवेयर बनाने तक की यात्रा—लेखक:',
    subtitleSuffix: '।',
    readInLabel: 'भाषा चुनें:',
    allTab: 'सभी',
    categories: {
      Beginning: 'शुरुआत',
      Growth: 'सीखना और विकास',
      Engineering: 'इंजीनियरिंग',
      Present: 'वर्तमान और आगे',
    },
    addCategoryTab: 'नई श्रेणी',
    categoryNamePlaceholder: 'श्रेणी का नाम',
    adminBtn: 'एडमिन',
    adminBadge: 'एडमिन',
    addChapterBtn: 'नया अध्याय',
    exportJsonBtn: 'JSON कॉपी करें',
    copiedBtn: 'कॉपी हो गया',
    logoutBtn: 'लॉगआउट',
    editBtn: 'संपादित करें',
    deleteBtn: 'हटाएँ',
    translatingNotice: 'कहानी का अनुवाद हो रहा है...',
  },
  ur: {
    heading: 'میرا سفر',
    subtitlePrefix:
      'زندگی کے آغاز اور کوڈنگ کے ابتدائی قدموں سے لے کر فل اسٹیک سافٹ ویئر بنانے تک کا سفر — تحریر:',
    subtitleSuffix: '۔',
    readInLabel: 'زبان منتخب کریں:',
    allTab: 'سب',
    categories: {
      Beginning: 'آغاز',
      Growth: 'سیکھنا اور ترقی',
      Engineering: 'انجینئرنگ',
      Present: 'موجودہ اور مستقبل',
    },
    addCategoryTab: 'نیا ٹیب',
    categoryNamePlaceholder: 'زمرے کا نام',
    adminBtn: 'ایڈمن',
    adminBadge: 'ایڈمن',
    addChapterBtn: 'نیا باب',
    exportJsonBtn: 'JSON کاپی کریں',
    copiedBtn: 'کاپی ہو گیا',
    logoutBtn: 'لاگ آؤٹ',
    editBtn: 'ترمیم کریں',
    deleteBtn: 'حذف کریں',
    translatingNotice: 'کہانی کا ترجمہ ہو رہا ہے...',
  },
};

const INITIAL_MILESTONES: StoryMilestone[] = [
  {
    id: 'chapter-1',
    yearOrDate: 'Early Roots',
    chapterTitle: 'Where My Story Began',
    authorName: AUTHOR.name,
    authorRole: AUTHOR.role,
    authorAvatar: AUTHOR.avatar,
    category: 'Beginning',
    image:
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80',
    quote:
      'Every journey starts small—with curiosity, family values, and the first spark to learn how things work.',
    paragraphs: [
      'My life story began with simple everyday roots, big dreams, and a quiet curiosity about how the world around me works. Growing up, I learned early on that patience, respect, and steady effort matter more than shortcuts.',
      'Even before I knew what full-stack software engineering meant, I liked figuring things out step by step and turning ideas into something real.',
    ],
    translations: {
      hinglish: {
        yearOrDate: 'Shuruaati Din',
        chapterTitle: 'Meri Kahani Ki Shuruaat',
        quote:
          'Har safar chhota hi shuru hota hai—jigyasa, parivaar ki seekh aur cheezon ko samajhne ki pehli chingari se.',
        paragraphs: [
          'Meri zindagi ki kahani aam rozmarra ki jadon, bade sapnon aur aas-paas ki duniya ko samajhne ki khamosh jigyasa se shuru hui. Badhte hue maine yeh seekha ki sabr, izzat aur lagataar mehnat shortcuts se kahin zyada zaroori hain.',
          'Jab mujhe full-stack software engineering ka matlab bhi nahi pata tha, tab bhi mujhe cheezon ko step-by-step samajhna aur khayalon ko haqeeqat mein badalna achha lagta tha.',
        ],
      },
      hi: {
        yearOrDate: 'शुरुआती दिन',
        chapterTitle: 'मेरी कहानी की शुरुआत',
        quote:
          'हर सफ़र छोटा ही शुरू होता है—जिज्ञासा, पारिवारिक मूल्यों और चीज़ों को समझने की पहली चिंगारी से।',
        paragraphs: [
          'मेरे जीवन की कहानी सरल रोज़मर्रा की जड़ों, बड़े सपनों और अपने आसपास की दुनिया को समझने की शांत जिज्ञासा से शुरू हुई। बड़े होते हुए मैंने सीखा कि धैर्य, सम्मान और निरंतर प्रयास शॉर्टकट से कहीं अधिक महत्वपूर्ण हैं।',
          'जब मुझे फुल-स्टैक सॉफ़्टवेयर इंजीनियरिंग का अर्थ भी नहीं पता था, तब भी मुझे चीज़ों को चरणबद्ध रूप से समझना और विचारों को वास्तविक रूप देना अच्छा लगता था।',
        ],
      },
      ur: {
        yearOrDate: 'ابتدائی دن',
        chapterTitle: 'میری کہانی کا آغاز',
        quote:
          'ہر سفر چھوٹا ہی شروع ہوتا ہے—تجسس، خاندانی اقدار اور چیزوں کو سمجھنے کی پہلی چنگاری سے۔',
        paragraphs: [
          'میری زندگی کی کہانی سادہ روزمرہ کی جڑوں، بڑے خوابوں اور اپنے ارد گرد کی دنیا کو سمجھنے کے خاموش تجسس سے شروع ہوئی۔ بڑے ہوتے ہوئے میں نے سیکھا کہ صبر، احترام اور مسلسل محنت شارٹ کٹ سے کہیں زیادہ اہم ہیں۔',
          'جب مجھے فل اسٹیک سافٹ ویئر انجینئرنگ کا مطلب بھی معلوم نہیں تھا، تب بھی مجھے چیزوں کو مرحلہ وار سمجھنا اور خیالات کو حقیقت میں بدلنا اچھا لگتا تھا۔',
        ],
      },
    },
  },
  {
    id: 'chapter-2',
    yearOrDate: 'First Code',
    chapterTitle: 'Discovering Technology & Web Development',
    authorName: AUTHOR.name,
    authorRole: AUTHOR.role,
    authorAvatar: AUTHOR.avatar,
    category: 'Growth',
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    quote:
      'Writing code on a blank screen felt like magic—and that feeling turned into a serious craft.',
    paragraphs: [
      'Once I started exploring web development, writing HTML, CSS, and JavaScript opened a whole new world. Seeing a page come alive in the browser pushed me to keep experimenting, breaking things, and learning how to fix them.',
      'During my Computer Science journey at RGPV Bhopal, I built my foundation across frontend UI, backend APIs, databases, and clean engineering habits.',
    ],
    translations: {
      hinglish: {
        yearOrDate: 'Pehla Code',
        chapterTitle: 'Technology Aur Web Development Ki Khoj',
        quote:
          'Ek khaali screen par code likhna jaadu jaisa laga—aur wahi ehsaas ek gambhir hunar ban gaya.',
        paragraphs: [
          'Jab maine web development explore karna shuru kiya, toh HTML, CSS aur JavaScript likhne se ek nayi duniya khul gayi. Browser mein page ko banta dekh kar mujhe naye experiments karne, galtiyan sudharne aur seekhte rehne ki प्रेरणा mili.',
          'RGPV Bhopal mein Computer Science ke safar ke dauran maine frontend UI, backend APIs, databases aur saaf engineering adaton ki mazboot buniyad banayi.',
        ],
      },
      hi: {
        yearOrDate: 'पहला कोड',
        chapterTitle: 'टेक्नोलॉजी और वेब डेवलपमेंट की खोज',
        quote:
          'एक खाली स्क्रीन पर कोड लिखना जादू जैसा लगा—और वही एहसास एक गंभीर हुनर बन गया।',
        paragraphs: [
          'जब मैंने वेब डेवलपमेंट को समझना शुरू किया, तो HTML, CSS और JavaScript लिखने से एक नई दुनिया खुल गई। ब्राउज़र में पेज को जीवंत होते देखकर मुझे प्रयोग करते रहने, गलतियों को सुधारने और सीखते रहने की प्रेरणा मिली।',
          'आरजीपीवी भोपाल में कंप्यूटर साइंस की यात्रा के दौरान मैंने फ्रंटएंड UI, बैकएंड APIs, डेटाबेस और स्वच्छ इंजीनियरिंग आदतों की मज़बूत नींव बनाई।',
        ],
      },
      ur: {
        yearOrDate: 'پہلا کوڈ',
        chapterTitle: 'ٹیکنالوجی اور ویب ڈویلپمنٹ کی تلاش',
        quote:
          'ایک خالی اسکرین پر کوڈ لکھنا جادو جیسا لگا — اور وہی احساس ایک سنجیدہ ہنر بن گیا۔',
        paragraphs: [
          'جب میں نے ویب ڈویلپمنٹ کو دریافت کرنا شروع کیا تو HTML، CSS اور JavaScript لکھنے سے ایک نئی دنیا کھل گئی۔ براؤزر میں صفحے کو بنتے دیکھ کر مجھے نئے تجربات کرنے، غلطیاں درست کرنے اور سیکھتے رہنے کا حوصلہ ملا۔',
          'آر جی پی وی بھوپال میں کمپیوٹر سائنس کے سفر کے دوران میں نے فرنٹ اینڈ UI، بیک اینڈ APIs، ڈیٹا بیس اور صاف انجینئرنگ عادات کی مضبوط بنیاد بنائی۔',
        ],
      },
    },
  },
  {
    id: 'chapter-3',
    yearOrDate: '2025 – 2026',
    chapterTitle: 'Building Full-Stack Products in Hyderabad',
    authorName: AUTHOR.name,
    authorRole: AUTHOR.role,
    authorAvatar: AUTHOR.avatar,
    category: 'Engineering',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    quote:
      'Real engineering is shipping fast, reliable, and human-friendly software—not just writing code that works on localhost.',
    paragraphs: [
      'Moving into software engineering roles across React, Next.js, TypeScript, Node.js, PHP, CodeIgniter 3, MySQL, and MongoDB shaped how I build real-world products today.',
      'From performance optimisation and Server-Side Rendering to modern UI and client applications, every project added another layer of confidence and discipline.',
    ],
    translations: {
      hinglish: {
        yearOrDate: '2025 – 2026',
        chapterTitle: 'Hyderabad Mein Full-Stack Products Banana',
        quote:
          'Asli engineering tez, bharosemand aur aasaan software deliver karna hai—sirf localhost par chalane wala code likhna nahi.',
        paragraphs: [
          'React, Next.js, TypeScript, Node.js, PHP, CodeIgniter 3, MySQL aur MongoDB ke saath software engineering ke safar ne aaj mere real-world products banane ka tareeqa badal diya.',
          'Performance optimisation aur Server-Side Rendering se lekar modern UI aur client applications tak, har project ne confidence aur discipline ko aur mazboot kiya.',
        ],
      },
      hi: {
        yearOrDate: '2025 – 2026',
        chapterTitle: 'हैदराबाद में फुल-स्टैक प्रोडक्ट्स का निर्माण',
        quote:
          'असली इंजीनियरिंग तेज़, भरोसेमंद और सरल सॉफ़्टवेयर पहुँचाना है—केवल लोकलहोस्ट पर चलने वाला कोड लिखना नहीं।',
        paragraphs: [
          'React, Next.js, TypeScript, Node.js, PHP, CodeIgniter 3, MySQL और MongoDB के साथ सॉफ़्टवेयर इंजीनियरिंग की भूमिकाओं ने आज मेरे वास्तविक उत्पादों को बनाने के तरीक़े को आकार दिया।',
          'परफ़ॉर्मेंस ऑप्टिमाइज़ेशन और सर्वर-साइड रेंडरिंग से लेकर आधुनिक UI और क्लाइंट एप्लिकेशन्स तक, हर प्रोजेक्ट ने आत्मविश्वास और अनुशासन को और बढ़ाया।',
        ],
      },
      ur: {
        yearOrDate: '2025 – 2026',
        chapterTitle: 'حیدرآباد میں فل اسٹیک پروڈکٹس کی تعمیر',
        quote:
          'حقیقی انجینئرنگ تیز، قابل اعتماد اور صارف دوست سافٹ ویئر فراہم کرنا ہے — صرف لوکل ہوسٹ پر چلنے والا کوڈ لکھنا نہیں۔',
        paragraphs: [
          'React، Next.js، TypeScript، Node.js، PHP، CodeIgniter 3، MySQL اور MongoDB کے ساتھ سافٹ ویئر انجینئرنگ کے سفر نے آج میری حقیقی پروڈکٹس بنانے کے انداز کو نکھارا۔',
          'پرفارمنس آپٹیمائزیشن اور سرور سائیڈ رینڈرنگ سے لے کر جدید UI اور کلائنٹ ایپلیکیشنز تک، ہر پروجیکٹ نے اعتماد اور نظم و ضبط کو مزید مضبوط کیا۔',
        ],
      },
    },
  },
  {
    id: 'chapter-4',
    yearOrDate: 'Today & Beyond',
    chapterTitle: 'Discipline, Growth & What Comes Next',
    authorName: AUTHOR.name,
    authorRole: AUTHOR.role,
    authorAvatar: AUTHOR.avatar,
    category: 'Present',
    image:
      'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    quote:
      'Consistency every single day beats waiting for the perfect moment.',
    paragraphs: [
      'Today, I am focused on growing sharper as a full-stack engineer, building impactful web experiences, and staying consistent in both work and personal life.',
      'This timeline is my living story—I will keep adding new chapters as my journey moves forward.',
    ],
    translations: {
      hinglish: {
        yearOrDate: 'Aaj Aur Aage',
        chapterTitle: 'Discipline, Growth Aur Agla Kadam',
        quote:
          'Har din ki lagataar koshish kisi "perfect waqt" ka intezar karne se behtar hai.',
        paragraphs: [
          'Aaj mera focus ek full-stack engineer ke roop mein aur behtar banna, impactful web experiences banana aur kaam aur personal life dono mein consistent rehna hai.',
          'Yeh timeline meri jeeti-jaagti kahani hai—jaise-jaise safar aage badhega, main naye chapters jodta rahunga.',
        ],
      },
      hi: {
        yearOrDate: 'आज और आगे',
        chapterTitle: 'अनुशासन, विकास और अगला कदम',
        quote:
          'हर दिन की निरंतरता किसी सही पल का इंतज़ार करने से बेहतर है।',
        paragraphs: [
          'आज मेरा ध्यान एक फुल-स्टैक इंजीनियर के रूप में और निखरने, प्रभावशाली वेब अनुभव बनाने और काम व व्यक्तिगत जीवन दोनों में निरंतर बने रहने पर है।',
          'यह टाइमलाइन मेरी जीवंत कहानी है—जैसे-जैसे मेरी यात्रा आगे बढ़ेगी, मैं इसमें नए अध्याय जोड़ता रहूँगा।',
        ],
      },
      ur: {
        yearOrDate: 'آج اور آگے',
        chapterTitle: 'نظم و ضبط، ترقی اور اگلا قدم',
        quote:
          'ہر دن کی تسلسل والی محنت کسی مثالی لمحے کے انتظار سے کہیں بہتر ہے۔',
        paragraphs: [
          'آج میری توجہ ایک فل اسٹیک انجینئر کے طور پر مزید نکھرنے، مؤثر ویب تجربات تخلیق کرنے اور کام و ذاتی زندگی دونوں میں مستقل مزاج رہنے پر مرکوز ہے۔',
          'یہ ٹائم لائن میری جیتی جاگتی کہانی ہے — جیسے جیسے میرا سفر آگے بڑھے گا، میں اس میں نئے ابواب شامل کرتا رہوں گا۔',
        ],
      },
    },
  },
];

const STORAGE_KEY = 'zikrullah_life_timeline_v1';
const CATEGORIES_STORAGE_KEY = 'zikrullah_story_categories_v1';
const ADMIN_SESSION_KEY = 'zikrullah_timeline_admin_v1';
const LANG_STORAGE_KEY = 'zikrullah_story_lang_v1';

const API_LANG_PAIR: Record<Exclude<ReaderLanguage, 'en' | 'hinglish'>, string> = {
  hi: 'en|hi',
  ur: 'en|ur',
};

function toRomanHinglish(text: string): string {
  const words = text.split(/(\s+)/);
  return words
    .map((token) => {
      if (/^\s+$/.test(token)) return token;
      const lower = token.toLowerCase().replace(/[^a-z']/g, '');
      const dict: Record<string, string> = {
        my: 'meri',
        life: 'zindagi',
        story: 'kahani',
        began: 'shuru hui',
        with: 'ke saath',
        simple: 'saada',
        everyday: 'rozmarra ki',
        big: 'bade',
        dreams: 'sapne',
        and: 'aur',
        curiosity: 'jigyasa',
        about: 'ke baare mein',
        how: 'kaise',
        the: '',
        world: 'duniya',
        works: 'kaam karti hai',
        every: 'har',
        journey: 'safar',
        starts: 'shuru hota hai',
        small: 'chhota',
        is: 'hai',
        to: 'ko',
        build: 'banana',
        building: 'banate hue',
        code: 'code',
        coding: 'coding',
        learning: 'seekhna',
        today: 'aaj',
        future: 'aage ka waqt',
      };
      return dict[lower] ?? token;
    })
    .join(' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

async function translatePlainText(
  text: string,
  targetLang: Exclude<ReaderLanguage, 'en'>
): Promise<string> {
  const clean = text.trim();
  if (!clean) return '';

  if (targetLang === 'hinglish') {
    try {
      const res = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|hi`
      );
      if (res.ok) {
        const data = await res.json();
        const hindiOut: string = data?.responseData?.translatedText || '';
        if (hindiOut && !hindiOut.includes('MYMEMORY WARNING')) {
          return `${clean} (${hindiOut})`;
        }
      }
    } catch {
      // fallback below
    }
    return toRomanHinglish(clean);
  }

  const pair = API_LANG_PAIR[targetLang];
  try {
    const res = await fetch(
      `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=${pair}`
    );
    if (res.ok) {
      const data = await res.json();
      const translated: string = data?.responseData?.translatedText || '';
      if (translated && !translated.includes('MYMEMORY WARNING')) {
        return translated;
      }
    }
  } catch {
    // fallback to original text if offline
  }
  return clean;
}

function AuthorMiniMeta({
  name,
  role,
  avatar,
}: {
  name: string;
  role: string;
  avatar?: string;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="mt-4 flex items-center gap-2.5">
      {avatar && !imgFailed ? (
        <img
          src={avatar}
          alt={name}
          onError={() => setImgFailed(true)}
          className="h-8 w-8 rounded-full object-cover border border-[#FFAF00]/50"
        />
      ) : (
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFAF00] text-[11px] font-extrabold text-black">
          {initials}
        </div>
      )}
      <div className="text-xs">
        <span className="font-bold text-gray-900 dark:text-white">{name}</span>
        <span className="mx-1.5 text-gray-400">•</span>
        <span className="text-gray-500 dark:text-slate-400">{role}</span>
      </div>
    </div>
  );
}

export default function LifeStoryAndThoughts() {
  const [milestones, setMilestones] =
    useState<StoryMilestone[]>(INITIAL_MILESTONES);
  const [categories, setCategories] =
    useState<string[]>([...BUILT_IN_CATEGORIES]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [language, setLanguage] = useState<ReaderLanguage>('en');
  const [isTranslating, setIsTranslating] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const languagePickerRef = useRef<HTMLDivElement>(null);
  const languageTriggerRef = useRef<HTMLButtonElement>(null);

  // Admin state
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryError, setCategoryError] = useState('');

  // Chapter Editor state (Create & Edit)
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [yearOrDate, setYearOrDate] = useState('');
  const [chapterTitle, setChapterTitle] = useState('');
  const [category, setCategory] = useState<string>('Beginning');
  const [image, setImage] = useState('');
  const [quote, setQuote] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [copiedAll, setCopiedAll] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('admin') === '1') {
      setIsLoginOpen(true);
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMilestones(parsed);
        }
      }
      const savedCategories = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      if (savedCategories) {
        const parsedCategories: unknown = JSON.parse(savedCategories);
        if (Array.isArray(parsedCategories)) {
          const customCategories: string[] = [];
          for (const value of parsedCategories) {
            if (typeof value !== 'string' || !value.trim()) continue;
            const name = value.trim();
            const exists = [...BUILT_IN_CATEGORIES, ...customCategories].some(
              (categoryName) =>
                categoryName.toLowerCase() === name.toLowerCase()
            );
            if (!exists) customCategories.push(name);
          }
          setCategories([...BUILT_IN_CATEGORIES, ...customCategories]);
        }
      }
      const savedLang = localStorage.getItem(LANG_STORAGE_KEY) as ReaderLanguage | null;
      if (
        savedLang &&
        ['en', 'hinglish', 'hi', 'ur'].includes(savedLang)
      ) {
        setLanguage(savedLang);
      }
      if (sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true') {
        setIsAdmin(true);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    const openAdminLogin = () => setIsLoginOpen(true);
    window.addEventListener('story:admin-login', openAdminLogin);
    return () => window.removeEventListener('story:admin-login', openAdminLogin);
  }, []);

  useEffect(() => {
    if (!isLanguageOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !languagePickerRef.current?.contains(event.target)
      ) {
        setIsLanguageOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLanguageOpen(false);
        languageTriggerRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLanguageOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, language);
    } catch {
      // ignore
    }

    if (language === 'en') return;

    const missingTranslation = milestones.some(
      (m) => !m.translations?.[language]
    );
    if (!missingTranslation) return;

    let cancelled = false;
    setIsTranslating(true);

    (async () => {
      const updated = await Promise.all(
        milestones.map(async (item) => {
          if (item.translations?.[language]) return item;

          const [tYear, tTitle, tQuote, ...tParagraphs] = await Promise.all([
            translatePlainText(item.yearOrDate, language),
            translatePlainText(item.chapterTitle, language),
            item.quote
              ? translatePlainText(item.quote, language)
              : Promise.resolve(undefined),
            ...item.paragraphs.map((p) => translatePlainText(p, language)),
          ]);

          return {
            ...item,
            translations: {
              ...item.translations,
              [language]: {
                yearOrDate: tYear,
                chapterTitle: tTitle,
                quote: tQuote,
                paragraphs: tParagraphs,
              },
            },
          };
        })
      );

      if (!cancelled) {
        setMilestones(updated);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        } catch {
          // ignore
        }
        setIsTranslating(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [language, milestones]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a' && !isAdmin) {
        e.preventDefault();
        setIsLoginOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isAdmin]);

  const persistMilestones = (next: StoryMilestone[]) => {
    setMilestones(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleAddCategory = (event: React.FormEvent) => {
    event.preventDefault();
    if (!isAdmin) return;

    const name = newCategoryName.trim();
    if (!name) return;

    if (categories.some((existing) => existing.toLowerCase() === name.toLowerCase())) {
      setCategoryError('This category already exists.');
      return;
    }

    const nextCategories = [...categories, name];
    try {
      localStorage.setItem(
        CATEGORIES_STORAGE_KEY,
        JSON.stringify(nextCategories)
      );
    } catch {
      setCategoryError('Could not save this category in this browser.');
      return;
    }

    setCategories(nextCategories);
    setSelectedCategory(name);
    setNewCategoryName('');
    setCategoryError('');
    setIsAddingCategory(false);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcodeInput === ADMIN_PASSCODE) {
      setIsAdmin(true);
      setIsLoginOpen(false);
      setPasscodeInput('');
      setLoginError('');
      try {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } catch {
        // ignore
      }
    } else {
      setLoginError('Invalid admin passcode.');
    }
  };

  const handleLogout = () => {
    setIsAdmin(false);
    setIsEditorOpen(false);
    setEditingId(null);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // ignore
    }
  };

  const openCreateModal = () => {
    if (!isAdmin) return;
    setEditingId(null);
    setYearOrDate('');
    setChapterTitle('');
    setCategory('Beginning');
    setImage('');
    setQuote('');
    setBodyText('');
    setIsEditorOpen(true);
  };

  const openEditModal = (item: StoryMilestone) => {
    if (!isAdmin) return;
    setEditingId(item.id);
    setYearOrDate(item.yearOrDate);
    setChapterTitle(item.chapterTitle);
    setCategory(item.category);
    setImage(item.image || '');
    setQuote(item.quote || '');
    setBodyText(item.paragraphs.join('\n\n'));
    setIsEditorOpen(true);
  };

  const handleDelete = (id: string) => {
    if (!isAdmin) return;
    if (!window.confirm('Delete this chapter from your life story?')) return;
    persistMilestones(milestones.filter((m) => m.id !== id));
  };

  const handleSaveChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !yearOrDate.trim() || !chapterTitle.trim() || !bodyText.trim())
      return;

    const paragraphs = bodyText
      .split(/\n\s*\n|\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (editingId) {
      const updated = milestones.map((m) =>
        m.id === editingId
          ? {
              ...m,
              yearOrDate: yearOrDate.trim(),
              chapterTitle: chapterTitle.trim(),
              category,
              image: image.trim() || undefined,
              quote: quote.trim() || undefined,
              paragraphs,
              translations: undefined,
            }
          : m
      );
      persistMilestones(updated);
      setIsEditorOpen(false);
      setEditingId(null);
      return;
    }

    const created: StoryMilestone = {
      id: `chapter-${Date.now()}`,
      yearOrDate: yearOrDate.trim(),
      chapterTitle: chapterTitle.trim(),
      authorName: AUTHOR.name,
      authorRole: AUTHOR.role,
      authorAvatar: AUTHOR.avatar,
      category,
      image: image.trim() || undefined,
      quote: quote.trim() || undefined,
      paragraphs,
    };

    persistMilestones([...milestones, created]);
    setIsEditorOpen(false);
  };

  const handleExportJson = () => {
    navigator.clipboard?.writeText(JSON.stringify(milestones, null, 2));
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const copy = UI_COPY[language];
  const isRtl = language === 'ur';
  const selectedLanguage =
    LANGUAGE_OPTIONS.find((option) => option.code === language) ??
    LANGUAGE_OPTIONS[0];

  const visibleMilestones =
    selectedCategory === 'All'
      ? milestones
      : milestones.filter((m) => m.category === selectedCategory);

  return (
    <section
      id="story"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="w-full py-12 sm:py-24 px-3 sm:px-6 lg:px-8 bg-white dark:bg-[#020617] text-gray-900 dark:text-white"
    >
      <div className="mx-auto max-w-5xl">
        {/* Top Section Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-gray-200 dark:border-slate-800 pb-5 sm:pb-7">
          <div>
            <h1 className="mt-2 sm:mt-3 text-2xl sm:text-5xl font-extrabold tracking-tight">
              {copy.heading}
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-gray-600 dark:text-slate-400">
              {copy.subtitlePrefix}{' '}
              <span className="font-semibold text-gray-900 dark:text-white">
                {AUTHOR.name}
              </span>
              {copy.subtitleSuffix}
            </p>
          </div>

          {/* Admin Controls */}
          <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
            {isAdmin ? (
              <>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ShieldCheck size={14} />
                  <span>{copy.adminBadge}</span>
                </span>
                <button
                  type="button"
                  onClick={openCreateModal}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FFAF00] px-4 text-xs sm:text-sm font-bold text-black hover:bg-amber-400 cursor-pointer"
                >
                  <Plus size={16} />
                  <span>{copy.addChapterBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-gray-300 dark:border-slate-700 px-3.5 text-xs font-semibold hover:border-[#FFAF00] cursor-pointer"
                >
                  {copiedAll ? (
                    <>
                      <Check size={14} className="text-emerald-500" />
                      <span>{copy.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
                      <span>{copy.exportJsonBtn}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-gray-300 dark:border-slate-700 px-3 text-xs font-semibold text-gray-600 dark:text-slate-300 hover:border-red-500 hover:text-red-500 cursor-pointer"
                >
                  <LogOut size={14} />
                  <span>{copy.logoutBtn}</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsLoginOpen(true)}
                aria-label="Admin Login"
                className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-full border border-gray-200 dark:border-slate-800 px-3 text-xs text-gray-400 hover:border-[#FFAF00] hover:text-amber-600 dark:hover:text-[#FFAF00] transition cursor-pointer"
              >
                <Lock size={12} />
                <span>{copy.adminBtn}</span>
              </button>
            )}
          </div>
        </div>

        {/* Language Switcher + Category Filter */}
        <div className="mt-5 sm:mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            ref={languagePickerRef}
            className="relative z-20 flex w-full items-center justify-between gap-2 rounded-2xl border border-gray-200 bg-gray-50 p-2.5 dark:border-slate-800 dark:bg-[#0B1120] sm:w-auto sm:gap-3 sm:rounded-full sm:px-4 sm:py-2"
          >
            <div className="flex min-w-0 shrink items-center gap-2 sm:gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFAF00]/15 text-[#D99000] dark:text-[#FFAF00]">
                <Globe size={17} />
              </span>
              <span
                id="story-language-label"
                className="whitespace-nowrap text-xs font-semibold text-gray-700 dark:text-slate-200 sm:text-sm"
              >
                {copy.readInLabel}
              </span>
            </div>
            <button
              ref={languageTriggerRef}
              id="story-language"
              type="button"
              onClick={() => setIsLanguageOpen((open) => !open)}
              aria-labelledby="story-language-label"
              aria-haspopup="listbox"
              aria-expanded={isLanguageOpen}
              aria-controls="story-language-options"
              className="flex h-10 w-36 shrink-0 items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white px-3 text-sm font-semibold text-gray-800 outline-none transition hover:border-[#FFAF00] focus:border-[#FFAF00] focus:ring-2 focus:ring-[#FFAF00]/20 dark:border-slate-700 dark:bg-[#020617] dark:text-slate-200 sm:w-48 cursor-pointer"
            >
              <span className="truncate">{selectedLanguage.label}</span>
              <span className="hidden shrink-0 text-[11px] font-medium text-gray-500 dark:text-slate-400 sm:inline">
                {selectedLanguage.nativeHint}
              </span>
              <ChevronDown
                size={15}
                className={`shrink-0 text-gray-500 transition-transform ${
                  isLanguageOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isLanguageOpen && (
              <div
                id="story-language-options"
                role="listbox"
                aria-labelledby="story-language-label"
                className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-white p-1.5 shadow-xl shadow-black/10 dark:border-slate-700 dark:bg-[#0B1120] dark:shadow-black/30 sm:left-auto sm:right-0 sm:w-64"
              >
                {LANGUAGE_OPTIONS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    role="option"
                    aria-selected={language === option.code}
                    onClick={() => {
                      setLanguage(option.code);
                      setIsLanguageOpen(false);
                    }}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      language === option.code
                        ? 'bg-[#FFAF00]/15 font-semibold text-amber-800 dark:text-[#FFAF00]'
                        : 'text-gray-700 hover:bg-gray-100 dark:text-slate-200 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{option.label}</span>
                    <span className="shrink-0 text-xs text-gray-500 dark:text-slate-400">
                      {option.nativeHint}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="-mx-3 flex gap-2 overflow-x-auto px-3 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {['All', ...categories].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCategory(tab)}
                  className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs sm:px-4 sm:text-sm font-semibold transition cursor-pointer ${
                    selectedCategory === tab
                      ? 'bg-[#FFAF00] text-black'
                      : 'border border-gray-300 dark:border-slate-800 bg-gray-50 dark:bg-[#0B1120] text-gray-700 dark:text-slate-300 hover:border-[#FFAF00]'
                  }`}
                >
                  {tab === 'All' ? copy.allTab : copy.categories[tab] ?? tab}
                </button>
              ))}
            {isAdmin &&
              (isAddingCategory ? (
                <form
                  onSubmit={handleAddCategory}
                  className="flex shrink-0 items-center gap-1.5"
                >
                  <input
                    autoFocus
                    value={newCategoryName}
                    onChange={(event) => {
                      setNewCategoryName(event.target.value);
                      setCategoryError('');
                    }}
                    maxLength={32}
                    required
                    aria-label={copy.categoryNamePlaceholder}
                    placeholder={copy.categoryNamePlaceholder}
                    className="h-9 w-36 rounded-full border border-gray-300 bg-white px-3 text-xs text-gray-800 outline-none focus:border-[#FFAF00] dark:border-slate-700 dark:bg-[#0B1120] dark:text-slate-200"
                  />
                  <button
                    type="submit"
                    aria-label="Save category"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFAF00] text-black hover:bg-amber-400"
                  >
                    <Check size={15} />
                  </button>
                  <button
                    type="button"
                    aria-label="Cancel adding category"
                    onClick={() => {
                      setIsAddingCategory(false);
                      setNewCategoryName('');
                      setCategoryError('');
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 text-gray-500 hover:border-gray-400 dark:border-slate-700 dark:text-slate-300"
                  >
                    <X size={15} />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsAddingCategory(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-dashed border-[#FFAF00] px-3.5 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-[#FFAF00]/10 dark:text-[#FFAF00]"
                >
                  <Plus size={14} />
                  <span>{copy.addCategoryTab}</span>
                </button>
              ))}
          </div>
          {isAdmin && categoryError && (
            <p className="mt-2 text-xs font-medium text-red-500" role="alert">
              {categoryError}
            </p>
          )}
        </div>

        {isTranslating && (
          <p className="mt-4 text-xs font-medium text-amber-600 dark:text-[#FFAF00]">
            {copy.translatingNotice}
          </p>
        )}

        {/* Vertical Dotted Timeline Layout */}
        <div
          className={`relative mt-8 sm:mt-12 ${
            isRtl ? 'pr-8 sm:pr-14' : 'pl-8 sm:pl-14'
          }`}
        >
          {/* Dotted Vertical Spine */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-2 bottom-2 w-0 border-l-2 border-dotted border-[#FFAF00]/60 ${
              isRtl ? 'right-3 sm:right-5' : 'left-3 sm:left-5'
            }`}
          />

          <div className="space-y-12 sm:space-y-20">
            {visibleMilestones.map((item) => {
              const localized =
                language === 'en' ? null : item.translations?.[language];
              const displayYear = localized?.yearOrDate || item.yearOrDate;
              const displayTitle = localized?.chapterTitle || item.chapterTitle;
              const displayQuote =
                localized && 'quote' in localized ? localized.quote : item.quote;
              const displayParagraphs =
                localized?.paragraphs && localized.paragraphs.length > 0
                  ? localized.paragraphs
                  : item.paragraphs;

              return (
                <div key={item.id} className="relative">
                  {/* Timeline Node Badge on the Dotted Line */}
                  <div
                    className={`absolute top-1 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#FFAF00] text-black shadow-md shadow-amber-500/20 ${
                      isRtl ? '-right-8 sm:-right-14' : '-left-8 sm:-left-14'
                    }`}
                  >
                    <Calendar size={15} />
                  </div>

                  {/* Milestone content with a full-width image */}
                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#FFAF00]">
                            {displayYear}
                          </span>
                          <span className="rounded-full border border-[#FFAF00]/30 bg-[#FFAF00]/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-[#FFAF00]">
                            {copy.categories[item.category] ?? item.category}
                          </span>
                        </div>

                        {isAdmin && (
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openEditModal(item)}
                              title="Edit chapter"
                              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 dark:border-slate-700 px-2.5 py-1 text-xs font-medium hover:border-[#FFAF00] hover:text-[#FFAF00] cursor-pointer"
                            >
                              <Edit3 size={12} />
                              <span>{copy.editBtn}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(item.id)}
                              title="Delete chapter"
                              className="inline-flex items-center gap-1 rounded-lg border border-gray-300 dark:border-slate-700 px-2.5 py-1 text-xs font-medium hover:border-red-500 hover:text-red-500 cursor-pointer"
                            >
                              <Trash2 size={12} />
                              <span>{copy.deleteBtn}</span>
                            </button>
                          </div>
                        )}
                      </div>

                      <h2 className="mt-2 text-lg sm:text-2xl font-bold text-gray-900 dark:text-white">
                        {displayTitle}
                      </h2>

                      <div className="mt-3 space-y-3 text-[13px] sm:text-base leading-6 sm:leading-relaxed text-gray-700 dark:text-slate-300">
                        {displayParagraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>

                      {displayQuote && (
                        <blockquote className="mt-4 flex items-start gap-2.5 rounded-2xl border-s-4 border-[#FFAF00] bg-gray-50 dark:bg-[#0B1120] p-3.5 text-xs sm:text-sm italic text-gray-700 dark:text-slate-300">
                          <Quote
                            size={15}
                            className="mt-0.5 shrink-0 text-[#FFAF00]"
                          />
                          <span>{displayQuote}</span>
                        </blockquote>
                      )}

                      <AuthorMiniMeta
                        name={item.authorName}
                        role={item.authorRole}
                        avatar={item.authorAvatar}
                      />
                    </div>

                    {item.image && (
                      <div className="w-full">
                        <div className="w-full overflow-hidden rounded-2xl sm:rounded-3xl border border-gray-200 dark:border-slate-800 bg-gray-50 dark:bg-[#0B1120] shadow-xl">
                          <img
                            src={item.image}
                            alt={displayTitle}
                            className="h-56 sm:h-96 lg:h-[420px] w-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Admin Passcode Modal */}
      {isLoginOpen && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-sm rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setIsLoginOpen(false);
                setLoginError('');
                setPasscodeInput('');
              }}
              aria-label="Close admin login"
              className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFAF00]/15 text-amber-700 dark:text-[#FFAF00]">
              <Lock size={20} />
            </div>

            <h3 className="mt-4 text-lg font-bold">Admin Access</h3>
            <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
              Enter your passcode to add, edit, or delete life story chapters.
            </p>

            <form onSubmit={handleLogin} className="mt-4 space-y-3">
              <input
                type="password"
                required
                autoFocus
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  if (loginError) setLoginError('');
                }}
                placeholder="Enter passcode..."
                className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-[#020617] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFAF00]"
              />
              {loginError && (
                <p className="text-xs font-medium text-red-500">{loginError}</p>
              )}
              <button
                type="submit"
                className="w-full rounded-full bg-[#FFAF00] py-2.5 text-xs sm:text-sm font-bold text-black hover:bg-amber-400 cursor-pointer"
              >
                Unlock Story Editor
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Admin Add / Edit Life Story Chapter Modal */}
      {isAdmin && isEditorOpen && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => {
                setIsEditorOpen(false);
                setEditingId(null);
              }}
              aria-label="Close chapter editor"
              className="absolute right-5 top-5 rounded-full p-2 text-gray-500 hover:bg-black/5 dark:hover:bg-white/10 cursor-pointer"
            >
              <X size={18} />
            </button>

            <h3 className="text-xl font-bold">
              {editingId ? 'Edit Life Story Chapter' : 'Add a Life Story Chapter'}
            </h3>
            <p className="mt-1 text-xs text-gray-500 dark:text-slate-400">
              Write from the start of your life or add a new milestone. Separate
              paragraphs with a blank line.
            </p>

            <form onSubmit={handleSaveChapter} className="mt-5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Year / Phase Label
                  </label>
                  <input
                    type="text"
                    required
                    value={yearOrDate}
                    onChange={(e) => setYearOrDate(e.target.value)}
                    placeholder="e.g., Childhood, 2018, College Days"
                    className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-[#020617] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFAF00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Stage / Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-[#020617] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFAF00]"
                  >
                    {categories.map((categoryName) => (
                      <option key={categoryName} value={categoryName}>
                        {copy.categories[categoryName] ?? categoryName}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Chapter Heading
                </label>
                <input
                  type="text"
                  required
                  value={chapterTitle}
                  onChange={(e) => setChapterTitle(e.target.value)}
                  placeholder="e.g., My Early Days & Biggest Lessons"
                  className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-[#020617] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFAF00]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="flex items-center gap-1 text-xs font-semibold mb-1.5">
                    <ImageIcon size={12} />
                    <span>Photo URL (optional)</span>
                  </label>
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="/images/my-story.jpg or https://..."
                    className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-[#020617] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFAF00]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Quote / Reflection (optional)
                  </label>
                  <input
                    type="text"
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="A meaningful line from this phase..."
                    className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-[#020617] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFAF00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">
                  Your Life Story Paragraphs
                </label>
                <textarea
                  rows={7}
                  required
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder="Write your real story from the beginning..."
                  className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-gray-50 dark:bg-[#020617] px-3.5 py-2.5 text-sm outline-none focus:border-[#FFAF00]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditorOpen(false);
                    setEditingId(null);
                  }}
                  className="rounded-full border border-gray-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-[#FFAF00] px-5 py-2 text-xs font-bold text-black hover:bg-amber-400 cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Add to My Journey'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}