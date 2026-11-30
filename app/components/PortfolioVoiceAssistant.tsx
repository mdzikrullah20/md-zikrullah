'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  X,
  Maximize2,
  Minimize2,
  Bot,
  RotateCcw,
  ArrowUpRight,
  AudioLines,
  Copy,
  Check,
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
} from 'lucide-react';

const UK_LOCALE = 'en-GB';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  resultIndex: number;
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onstart: (() => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtorLike = new () => SpeechRecognitionLike;

const DEFAULT_Question = [
  // About
  'Who is Md Zikrullah?',
  'How can I contact him?',
  'Where can I find his GitHub?',
  'What are his career goals?',

  // Skills & Experience
  'What are his technical skills?',
  'What is his work experience?',
  'What technologies does he work with?',
  'What are his strongest skills?',
  'Is he a frontend or full-stack developer?',
  'What frameworks does he know?',

  // Projects
  'Show me his best projects',
  'Tell me about his latest project',
  'Which projects has he built?',
  'Explain his projects and technologies used',
  'What was his role in these projects?',
  'Can I see his live projects?',

  // Education & Career
  'What is his educational background?',
  'Is he available for work?',
  'Is he looking for new opportunities?',
  'Why should I hire him?',
  'What makes him different from other developers?',

  // Technical
  'Does he work with Next.js?',
  'Does he have experience with AI?',
  'Can he build full-stack applications?',
  'Can he build e-commerce websites?',
  'What is his development workflow?',

  // Contact
  'How can I contact him?',
  'Can I hire him for a project?',
  'How can I collaborate with him?',
  'Does he accept freelance projects?',
  'Where can I find his GitHub?',
  'Can I download his resume?',
];

const DEVELOPER_PROFILE = {
  name: 'Md Zikrullah',
  assistantName: 'AI Assistant',
  role: 'Full-Stack Software Engineer & Web Developer',
  location: 'Hyderabad, Telangana, India',
  email: 'work.zikrullah@gmail.com',
  phone: '8084872966',
  github: 'https://github.com/mdzikrullah20',
  experience: [
    {
      role: 'Software Engineer',
      company: 'Labtron Equipment Ltd',
      period: 'Jul 13, 2026 - Present',
      summary:
        'Builds and maintains web applications, dynamic product and category pages, optimised MySQL queries, and SEO with PHP, CodeIgniter 3, MySQL, HTML5, CSS3, JavaScript, and Bootstrap.',
    },
    {
      role: 'Associate Software Engineer',
      company: 'Prastanda Consulting',
      period: 'Mar 2025 - Mar 2026',
      summary:
        'Built responsive React.js, Next.js, and TypeScript applications, improved load performance and SEO, integrated REST APIs and analytics, and collaborated in Agile workflows.',
    },
    {
      role: 'Junior Software Developer Intern',
      company: 'LeopardRuns Innovations and Technology',
      period: 'Jan 2025 - Mar 2025',
      summary:
        'Built responsive React.js, HTML, CSS, and JavaScript interfaces with strong accessibility and SEO practices.',
    },
  ],
  skills: {
    languages: 'JavaScript (ES6+), TypeScript, Python, PHP, HTML5, CSS3',
    frontend:
      'React.js, Next.js, React Native, Tailwind CSS, Bootstrap, Framer Motion, Responsive Web Design, SSR/SSG',
    backend:
      'Node.js, Express.js, FastAPI, Django, PHP, CodeIgniter 3, REST APIs, JWT, OAuth 2.0, WebSockets',
    databasesAndTools:
      'MySQL, MongoDB, Redux Toolkit, Zustand, Git, GitHub Actions, Docker, Linux, Nginx, AWS (EC2, S3), Vercel, Netlify, Jest, Postman, Jira, Figma',
  },
  projects: {
    zikks: {
      name: 'zikks.com',
      summary:
        'Digital transformation company website offering AI solutions, Salesforce services, custom app development, web development, UI/UX design, and digital marketing, focused on helping businesses grow through modern technology.',
      tech: 'Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Vercel',
    },
    laboquest: {
      name: 'Laboquest / LABOVAMED',
      summary:
        'Laboratory and medical equipment web application built for structured equipment discovery and clean UI.',
      tech: 'Next.js, Tailwind CSS, Roboto typography',
    },
    movingplace: {
      name: 'MovingPlace.com',
      summary:
        'Web platform focused on load speed, code splitting, Headless CMS APIs, and technical SEO.',
      tech: 'Modern web stack, Headless CMS APIs, SEO',
    },
    securityplace: {
      name: 'SecurityPlace.com',
      summary:
        'Responsive multi-page application built with Next.js SSR, reusable components across 32+ pages, and mobile-first layout.',
      tech: 'Next.js (SSR), reusable component library',
    },
  },
  education: 'B.Tech in Computer Science (2023 - 2026), RGPV, Bhopal, India',
  certification:
    'Full-Stack Web Development Certificate — Udemy (Dec 2024): React.js, Node.js, Express.js, Tailwind CSS, Bootstrap',
};

const GREETING_REPLIES = {
  en: [
    'Hey! 👋 What would you like to know about Zikrullah?',
    'Hi there! How can I help you?',
    'Hello! Looking to explore his portfolio?',
    "Hey! I'm here. Ask me anything.",
  ],
  hinglish: [
    'Hey! 👋 Zikrullah ke baare mein kya jaanna chahenge?',
    'Hi! Bataiye main kaise help kar sakta hoon?',
    'Hello! Portfolio explore karna hai ya kisi project ke baare mein poochhna hai?',
  ],
  hindi: [
    'नमस्ते! 👋 आप ज़िकरुल्लाह के बारे में क्या जानना चाहेंगे?',
    'नमस्कार! बताइए मैं आपकी कैसे मदद कर सकता हूँ?',
  ],
};

const UNKNOWN_REPLIES = {
  en: [
    "I don't have that information confirmed yet, so I don't want to guess. You can ask Zikrullah directly through the contact section for an accurate answer.",
    "I'm not sure about that one, and I don't want to give you wrong details. Feel free to reach out to Zikrullah directly via the portfolio contact page.",
    "That information isn't available to me right now. You can contact Zikrullah directly for the exact details.",
  ],
  hinglish: [
    'Is baare mein mere paas confirmed information nahi hai, isliye main guess nahi karna chahta. Aap Zikrullah se directly contact section ke through pooch sakte hain.',
    'Mujhe iski exact detail abhi confirm nahi hai. Sahi answer ke liye aap Zikrullah se directly contact kar sakte hain.',
  ],
  hindi: [
    'मेरे पास इस विषय की पक्की जानकारी उपलब्ध नहीं है, इसलिए मैं अंदाज़ा नहीं लगाना चाहता। सटीक जानकारी के लिए आप ज़िकरुल्लाह से सीधे संपर्क कर सकते हैं।',
  ],
};

const INITIAL_GREETING =
  "Hey! 👋 I'm Zikrullah's AI portfolio assistant. Ask me about his skills, projects, experience, or how to connect with him.";

const DEFAULT_SUGGESTIONS = DEFAULT_Question.slice(0, 4);

interface MemoryState {
  activeTopic: keyof typeof DEVELOPER_PROFILE.projects | null;
  greetingIdx: number;
  unknownIdx: number;
}

interface AssistantResponse {
  reply: string;
  link: { label: string; href: string } | null;
  memory: MemoryState;
}

function getContextualSuggestions(
  topic: keyof typeof DEVELOPER_PROFILE.projects | null
) {
  if (topic === 'zikks') {
    return [
      'What technologies were used in zikks.com?',
      'Tell me about Laboquest / LABOVAMED',
      'What are his technical skills?',
      'How can I contact him?',
    ];
  }
  if (topic === 'laboquest') {
    return [
      'What stack powers Laboquest / LABOVAMED?',
      'Tell me about zikks.com',
      'What is his work experience?',
      'How can I contact him?',
    ];
  }
  return DEFAULT_SUGGESTIONS;
}

function formatForSpeech(text = '') {
  return text
    .replace(/\*\*/g, '')
    .replace(/[#*`•😄👋]/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/\n+/g, '. ')
    .trim();
}

function detectLanguage(text: string): 'en' | 'hinglish' | 'hindi' {
  if (/[\u0900-\u097F]/.test(text)) return 'hindi';
  const q = text.toLowerCase();
  if (
    /\b(kaun|kya|kaise|kitna|kitni|batao|bataiye|karo|karte|banate|hai|hain|aur|ke baare|kahan|umar|salary|yaar|bhai|acha|theek)\b/.test(
      q
    )
  ) {
    return 'hinglish';
  }
  return 'en';
}

function getRotatedUnknown(
  lang: 'en' | 'hinglish' | 'hindi',
  memory: MemoryState
): AssistantResponse {
  const list = UNKNOWN_REPLIES[lang];
  const idx = memory.unknownIdx % list.length;
  return {
    reply: list[idx],
    link: { label: 'Contact Zikrullah', href: '/quote' },
    memory: { ...memory, unknownIdx: memory.unknownIdx + 1 },
  };
}

function generateAssistantReply(
  rawInput: string,
  memory: MemoryState
): AssistantResponse {
  const text = rawInput.trim();
  const q = text.toLowerCase();
  const lang = detectLanguage(text);

  const updatedMemory: MemoryState = { ...memory };
  if (q.includes('zikks')) updatedMemory.activeTopic = 'zikks';
  else if (q.includes('laboquest') || q.includes('labovamed'))
    updatedMemory.activeTopic = 'laboquest';
  else if (q.includes('movingplace')) updatedMemory.activeTopic = 'movingplace';
  else if (q.includes('securityplace')) updatedMemory.activeTopic = 'securityplace';

  // 1. Greetings (short, rotated)
  if (
    /^(hi|hello|hey|hii|yo|namaste|namaskar|assalam|good morning|good afternoon|good evening|what's up|whats up|sup|how are you|kaise ho|kya haal)[!.?\s]*$/i.test(
      q
    )
  ) {
    const list = GREETING_REPLIES[lang];
    const idx = updatedMemory.greetingIdx % list.length;
    updatedMemory.greetingIdx += 1;
    return {
      reply: list[idx],
      link: null,
      memory: updatedMemory,
    };
  }

  // 2. Casual / Fun / Jokes
  if (q.includes('joke') || q.includes('funny') || q.includes('roast')) {
    return {
      reply:
        "Why do programmers prefer dark mode? Because light attracts bugs! 😄 Anyway, want to check out Zikrullah's skills or projects?",
      link: null,
      memory: updatedMemory,
    };
  }

  // 3. Personal / Private Questions (never invent age, relationship, weaknesses)
  if (
    q.includes('girlfriend') ||
    q.includes('single') ||
    q.includes('married') ||
    q.includes('relationship') ||
    q.includes('how old') ||
    q.includes('age') ||
    q.includes('umar') ||
    q.includes('hobby') ||
    q.includes('hobbies') ||
    q.includes('good person') ||
    q.includes('salary') ||
    q.includes('ctc') ||
    q.includes('package') ||
    q.includes('address') ||
    q.includes('net worth')
  ) {
    return {
      reply:
        lang === 'hinglish'
          ? "Is baare mein mere paas confirmed information nahi hai 😄 Aap Zikrullah se directly pooch sakte hain."
          : "That’s something I don't have confirmed information about 😄",
      link: null,
      memory: updatedMemory,
    };
  }

  if (q.includes('weakness') || q.includes('weaknesses')) {
    return {
      reply:
        "I don't have enough confirmed information to judge his personal weaknesses—you can ask Zikrullah directly during a conversation or interview.",
      link: null,
      memory: updatedMemory,
    };
  }

  // 4. Identity & Creator
  if (
    q.includes('who created you') ||
    q.includes('who made you') ||
    q.includes('kisne banaya')
  ) {
    return {
      reply:
        lang === 'hinglish'
          ? 'Mujhe Md Zikrullah ne banaya hai taaki visitors unke portfolio aur kaam ke baare mein easily jaan sakein.'
          : 'I was created by Md Zikrullah to help people explore his portfolio and learn about his work.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (
    q.includes('who are you') ||
    q.includes('your name') ||
    q.includes('tum kaun') ||
    q === 'assistant'
  ) {
    return {
      reply:
        lang === 'hinglish'
          ? 'Main Zikrullah ka AI portfolio assistant hoon. Main unki skills, projects, experience aur contact details ke baare mein bata sakta hoon.'
          : 'I’m Zikrullah’s AI portfolio assistant. I can tell you about his skills, projects, experience, and help you connect with him.',
      link: null,
      memory: updatedMemory,
    };
  }

  // 5. Opinions / Strengths ("Is he a good developer?", "Why should I hire him?")
  if (
    q.includes('good developer') ||
    q.includes('talented') ||
    q.includes('hardworking') ||
    q.includes('why should i hire') ||
    q.includes('different from other developers') ||
    q.includes('strongest skills')
  ) {
    return {
      reply:
        'Based on his documented work, Zikrullah brings full-stack execution across React, Next.js, TypeScript, Node.js, and PHP/MySQL, with practical focus on SSR performance, reusable UI architecture, and technical SEO.',
      link: { label: 'View Resume', href: '/resume' },
      memory: updatedMemory,
    };
  }

  // 6. About Zikrullah / Background / Career Goals
  if (q.includes('career goal') || q.includes('career goals')) {
    return {
      reply:
        'He focuses on engineering scalable full-stack web applications, responsive user interfaces, and AI-enabled digital products.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (
    q.includes('who is') ||
    q.includes('tell me about him') ||
    q.includes('about him') ||
    q.includes('about zikrullah') ||
    q.includes('his background') ||
    q.includes('introduce') ||
    q.includes('zikrullah kaun')
  ) {
    return {
      reply:
        lang === 'hinglish'
          ? `${DEVELOPER_PROFILE.name} ${DEVELOPER_PROFILE.location} se ek Full-Stack Software Engineer hain. Wo React, Next.js, TypeScript, Node.js aur PHP ke saath modern web applications banate hain.`
          : `${DEVELOPER_PROFILE.name} is a ${DEVELOPER_PROFILE.role} based in ${DEVELOPER_PROFILE.location}, building modern, responsive web applications across frontend and backend technologies.`,
      link: { label: 'View Resume', href: '/resume' },
      memory: updatedMemory,
    };
  }

  // 7. Skills & Technical Capabilities (short by default, detailed when asked)
  if (q.includes('frontend or full-stack') || q.includes('build full-stack')) {
    return {
      reply:
        'He is a Full-Stack Software Engineer—building responsive React/Next.js frontends as well as Node.js, Python, and PHP/MySQL backends and REST APIs.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (q.includes('frameworks does he know') || q.includes('framework')) {
    return {
      reply:
        'Frontend & mobile: React.js, Next.js, React Native, Tailwind CSS, Bootstrap. Backend: Express.js, FastAPI, Django, and CodeIgniter 3.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (q.includes('work with next.js') || q.includes('next.js')) {
    return {
      reply:
        'Yes—Next.js is one of his primary frameworks, which he uses for App Router architecture, Server-Side Rendering (SSR), static generation, and SEO in projects like zikks.com, Laboquest, and SecurityPlace.com.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (q.includes('experience with ai')) {
    return {
      reply:
        'Yes—he integrates AI solutions and conversational assistants into modern web applications alongside his full-stack engineering work.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (q.includes('e-commerce') || q.includes('ecommerce')) {
    return {
      reply:
        'Yes, he can build responsive web storefronts and product-driven platforms with structured catalogues, APIs, and SEO. Feel free to reach out to discuss your project scope.',
      link: { label: 'Discuss a Project', href: '/quote' },
      memory: updatedMemory,
    };
  }

  if (q.includes('development workflow') || q.includes('workflow')) {
    return {
      reply:
        'He uses Git & GitHub (branching and PR reviews), Jira, Figma, Postman, Jest, and deploys with Docker, AWS, or Vercel in Agile workflows.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('technologies does he work with') ||
    q.includes('frontend') ||
    q.includes('backend') ||
    q.includes('database') ||
    q.includes('react') ||
    q.includes('node') ||
    q.includes('php') ||
    q.includes('python') ||
    q.includes('typescript')
  ) {
    const wantsDetail =
      q.includes('detail') ||
      q.includes('explain') ||
      q.includes('list') ||
      q.includes('all');

    return {
      reply: wantsDetail
        ? `• **Languages:** ${DEVELOPER_PROFILE.skills.languages}\n• **Frontend:** ${DEVELOPER_PROFILE.skills.frontend}\n• **Backend & APIs:** ${DEVELOPER_PROFILE.skills.backend}\n• **Databases & Tools:** ${DEVELOPER_PROFILE.skills.databasesAndTools}`
        : 'His core stack includes React.js, Next.js, TypeScript, JavaScript, Tailwind CSS, Node.js, Express.js, Python (FastAPI/Django), PHP (CodeIgniter 3), MySQL, and MongoDB.',
      link: { label: 'Full Skills in CV', href: '/resume' },
      memory: updatedMemory,
    };
  }

  // 8. Experience & Education
  if (
    q.includes('education') ||
    q.includes('degree') ||
    q.includes('college') ||
    q.includes('certif')
  ) {
    return {
      reply: `He holds a ${DEVELOPER_PROFILE.education}, plus a ${DEVELOPER_PROFILE.certification}.`,
      link: { label: 'Open Resume', href: '/resume' },
      memory: updatedMemory,
    };
  }

  if (
    q.includes('work experience') ||
    q.includes('experience') ||
    q.includes('current company') ||
    q.includes('current job') ||
    q.includes('job') ||
    q.includes('company')
  ) {
    const wantsDetail =
      q.includes('detail') || q.includes('explain') || q.includes('all');
    if (wantsDetail) {
      const expLines = DEVELOPER_PROFILE.experience
        .map((e) => `• **${e.role}** — ${e.company} (${e.period}): ${e.summary}`)
        .join('\n');
      return {
        reply: expLines,
        link: { label: 'Open Resume', href: '/resume' },
        memory: updatedMemory,
      };
    }

    return {
      reply:
        'He works as a Software Engineer at Labtron Equipment Ltd (Jul 2026–Present) and previously worked as an Associate Software Engineer at Prastanda Consulting (Mar 2025–Mar 2026) and Junior Software Developer Intern at LeopardRuns.',
      link: { label: 'Open Resume', href: '/resume' },
      memory: updatedMemory,
    };
  }

  // 9. Follow-up on active project
  const projectKeys = Object.keys(DEVELOPER_PROFILE.projects) as Array<
    keyof typeof DEVELOPER_PROFILE.projects
  >;
  const activeTopic = updatedMemory.activeTopic;
  const activeProj =
    activeTopic && projectKeys.includes(activeTopic)
      ? DEVELOPER_PROFILE.projects[activeTopic]
      : null;

  if (
    activeProj &&
    (q.includes('tech') ||
      q.includes('feature') ||
      q.includes('more') ||
      q.includes('this project') ||
      q.includes('why')) &&
    !q.includes('projects')
  ) {
    return {
      reply: `${activeProj.name} uses ${activeProj.tech}. ${activeProj.summary}`,
      link: null,
      memory: updatedMemory,
    };
  }

  // 10. Projects
  if (q.includes('latest project')) {
    return {
      reply: `One of his featured recent projects is **zikks.com** (${DEVELOPER_PROFILE.projects.zikks.tech}) — ${DEVELOPER_PROFILE.projects.zikks.summary}`,
      link: null,
      memory: { ...updatedMemory, activeTopic: 'zikks' },
    };
  }

  if (q.includes('role in these projects') || q.includes('his role')) {
    return {
      reply:
        'He handled frontend and full-stack architecture, reusable component development, Next.js rendering and speed optimisation, API integration, and technical SEO.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (
    q.includes('project') ||
    q.includes('zikks') ||
    q.includes('laboquest') ||
    q.includes('labovamed') ||
    q.includes('movingplace') ||
    q.includes('securityplace')
  ) {
    if (activeProj && !q.includes('projects')) {
      return {
        reply: `**${activeProj.name}** — ${activeProj.summary} Built with ${activeProj.tech}.`,
        link: null,
        memory: updatedMemory,
      };
    }

    const wantsDetail =
      q.includes('explain') || q.includes('detail') || q.includes('technologies used');

    return {
      reply: wantsDetail
        ? `• **zikks.com** (${DEVELOPER_PROFILE.projects.zikks.tech}) — ${DEVELOPER_PROFILE.projects.zikks.summary}\n• **Laboquest / LABOVAMED** (${DEVELOPER_PROFILE.projects.laboquest.tech}) — ${DEVELOPER_PROFILE.projects.laboquest.summary}\n• **MovingPlace.com** — ${DEVELOPER_PROFILE.projects.movingplace.summary}\n• **SecurityPlace.com** — ${DEVELOPER_PROFILE.projects.securityplace.summary}`
        : 'His key projects include **zikks.com**, **Laboquest / LABOVAMED**, **MovingPlace.com**, and **SecurityPlace.com**. Which one would you like to know more about?',
      link: null,
      memory: updatedMemory,
    };
  }

  // 11. Contact, GitHub, Resume & Hiring/Availability
  if (q.includes('github')) {
    return {
      reply: `You can check out his GitHub here: **${DEVELOPER_PROFILE.github}**`,
      link: null,
      memory: updatedMemory,
    };
  }

  if (q.includes('resume') || q.includes('cv')) {
    return {
      reply: 'You can view or download Zikrullah’s resume directly on the Resume page.',
      link: { label: 'Open Resume', href: '/resume' },
      memory: updatedMemory,
    };
  }

  if (
    q.includes('available for work') ||
    q.includes('looking for new opportunities') ||
    q.includes('accept freelance')
  ) {
    return {
      reply: `I don't have his live real-time availability status confirmed, so it's best to message him directly at **${DEVELOPER_PROFILE.email}** or through the contact page to discuss roles or freelance projects.`,
      link: { label: 'Contact Zikrullah', href: '/quote' },
      memory: updatedMemory,
    };
  }

  if (
    q.includes('hire') ||
    q.includes('collaborate') ||
    q.includes('recruiter') ||
    q.includes('service') ||
    q.includes('quote') ||
    q.includes('price') ||
    q.includes('cost') ||
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('phone') ||
    q.includes('number')
  ) {
    return {
      reply:
        lang === 'hinglish'
          ? `Aap Zikrullah ko **${DEVELOPER_PROFILE.email}** par email kar sakte hain, **${DEVELOPER_PROFILE.phone}** par call kar sakte hain, ya Get a Quote page par details share kar sakte hain.`
          : `You can reach Zikrullah at **${DEVELOPER_PROFILE.email}**, call **${DEVELOPER_PROFILE.phone}**, or share your requirements through the Get a Quote page.`,
      link: { label: 'Get a Quote', href: '/quote' },
      memory: updatedMemory,
    };
  }

  // 12. General Technical Questions (short direct answers)
  if (q.includes('why react') || q.includes('what is react')) {
    return {
      reply:
        'React is a JavaScript library for building user interfaces out of reusable, state-driven components, making complex UIs easier to scale and maintain.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (q.includes('ssr') || q.includes('server side rendering')) {
    return {
      reply:
        'Server-Side Rendering (SSR) renders HTML on the server per request, improving initial load speed and search engine indexing compared to client-only rendering.',
      link: null,
      memory: updatedMemory,
    };
  }

  if (q.includes('rest api') || q.includes('what is an api')) {
    return {
      reply:
        'A REST API lets a frontend and backend exchange structured data (usually JSON) over standard HTTP methods like GET, POST, PUT, and DELETE.',
      link: null,
      memory: updatedMemory,
    };
  }

  // 13. Fallback for unknown queries
  return getRotatedUnknown(lang, updatedMemory);
}

function renderFormattedText(text: string) {
  return text.split('\n').map((line, lineIdx) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={lineIdx} className={lineIdx > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, partIdx) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong
                key={partIdx}
                className="font-semibold text-gray-950 dark:text-white"
              >
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <React.Fragment key={partIdx}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

export default function PortfolioVoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [liveVoiceMode, setLiveVoiceMode] = useState(false);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Record<number, 'up' | 'down'>>({});
  const [memory, setMemory] = useState<MemoryState>({
    activeTopic: null,
    greetingIdx: 0,
    unknownIdx: 0,
  });
  const [messages, setMessages] = useState<
    Array<{
      role: 'user' | 'assistant';
      text: string;
      link: { label: string; href: string } | null;
    }>
  >([
    {
      role: 'assistant',
      text: INITIAL_GREETING,
      link: null,
    },
  ]);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const listEndRef = useRef<HTMLDivElement | null>(null);
  const liveVoiceRef = useRef(false);
  const streamTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const finalTranscriptRef = useRef('');
  const silenceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    liveVoiceRef.current = liveVoiceMode;
  }, [liveVoiceMode]);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen, isFullScreen, isTyping]);

  useEffect(() => {
    return () => {
      if (streamTimerRef.current) clearInterval(streamTimerRef.current);
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      if (typeof window !== 'undefined') {
        window.speechSynthesis?.cancel();
      }
      recognitionRef.current?.stop?.();
    };
  }, []);

  const pickUkVoice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return null;
    }
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang?.toLowerCase() === 'en-gb') ||
      voices.find((v) => v.lang?.toLowerCase().startsWith('en-gb')) ||
      voices.find((v) => v.name?.toLowerCase().includes('uk')) ||
      voices.find((v) => v.lang?.toLowerCase().startsWith('en')) ||
      null
    );
  };

  const submitSpokenSentence = (spokenText: string) => {
    if (silenceTimerRef.current) {
      clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
    const cleaned = spokenText.trim();
    finalTranscriptRef.current = '';
    try {
      recognitionRef.current?.stop?.();
    } catch {
      // ignore
    }
    setIsListening(false);
    if (cleaned) {
      handleSend(cleaned);
    }
  };

  const startListeningFullUtterance = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognitionCtor =
      (window as unknown as { SpeechRecognition?: SpeechRecognitionCtorLike })
        .SpeechRecognition ||
      (
        window as unknown as {
          webkitSpeechRecognition?: SpeechRecognitionCtorLike;
        }
      ).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setLiveVoiceMode(false);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Voice recognition is not supported in this browser. Please type your question below.',
          link: null,
        },
      ]);
      return;
    }

    try {
      recognitionRef.current?.stop?.();
    } catch {
      // ignore
    }

    finalTranscriptRef.current = '';
    const recognition = new SpeechRecognitionCtor();
    recognition.lang = UK_LOCALE;
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event: SpeechRecognitionEventLike) => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

      let interim = '';
      let finalChunk = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0]?.transcript || '';
        if (event.results[i].isFinal) {
          finalChunk += transcript + ' ';
        } else {
          interim += transcript;
        }
      }

      if (finalChunk.trim()) {
        finalTranscriptRef.current = `${finalTranscriptRef.current} ${finalChunk}`.trim();
      }

      const livePreview = `${finalTranscriptRef.current} ${interim}`.trim();
      setInput(livePreview);

      silenceTimerRef.current = setTimeout(() => {
        const completeText = livePreview || finalTranscriptRef.current;
        if (completeText.trim()) {
          submitSpokenSentence(completeText);
        }
      }, 1400);
    };

    recognition.onerror = () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      setIsListening(false);
    };

    recognition.onend = () => {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      const pending = finalTranscriptRef.current.trim();
      if (pending) {
        finalTranscriptRef.current = '';
        setIsListening(false);
        handleSend(pending);
      } else {
        setIsListening(false);
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const speakText = (
    text: string,
    options: { autoContinueCall?: boolean; force?: boolean } = {}
  ) => {
    const { autoContinueCall = false, force = false } = options;

    if (
      (!force && !voiceEnabled) ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      if (autoContinueCall && liveVoiceRef.current) {
        setTimeout(() => startListeningFullUtterance(), 350);
      }
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(formatForSpeech(text));
    const ukVoice = pickUkVoice();
    if (ukVoice) {
      utterance.voice = ukVoice;
    }
    utterance.lang = UK_LOCALE;
    utterance.rate = 0.98;
    utterance.pitch = 1.02;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      if (autoContinueCall && liveVoiceRef.current) {
        setTimeout(() => startListeningFullUtterance(), 350);
      }
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const streamAssistantMessage = (
    fullText: string,
    link: { label: string; href: string } | null,
    autoSpeakInCall: boolean
  ) => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);

    setIsTyping(true);
    setMessages((prev) => [...prev, { role: 'assistant', text: '', link: null }]);

    const words = fullText.split(' ');
    let index = 0;

    // Chat mode me auto-speak band: sirf live voice mode me bolta hai
    if (autoSpeakInCall) {
      speakText(fullText, { autoContinueCall: true });
    }

    streamTimerRef.current = setInterval(() => {
      index += 3;
      const slice = words.slice(0, index).join(' ');
      const done = index >= words.length;

      setMessages((prev) => {
        const copy = [...prev];
        const lastIdx = copy.length - 1;
        if (lastIdx >= 0 && copy[lastIdx].role === 'assistant') {
          copy[lastIdx] = {
            role: 'assistant',
            text: done ? fullText : slice,
            link: done ? link : null,
          };
        }
        return copy;
      });

      if (done) {
        if (streamTimerRef.current) clearInterval(streamTimerRef.current);
        setIsTyping(false);
      }
    }, 32);
  };

  const handleOpenAssistant = () => {
    setIsOpen(true);
  };

  const handleSend = (overrideText?: string) => {
    const query = (overrideText ?? input).trim();
    if (!query || isTyping) return;

    const { reply, link, memory: nextMemory } = generateAssistantReply(
      query,
      memory
    );
    setMemory(nextMemory);
    setMessages((prev) => [...prev, { role: 'user', text: query, link: null }]);
    setInput('');
    streamAssistantMessage(reply, link, liveVoiceRef.current);
  };

  const toggleSingleMic = () => {
    if (isListening) {
      const currentSpoken = input || finalTranscriptRef.current;
      if (currentSpoken.trim()) {
        submitSpokenSentence(currentSpoken);
      } else {
        recognitionRef.current?.stop?.();
        setIsListening(false);
      }
      return;
    }
    startListeningFullUtterance();
  };

  const toggleLiveVoiceChat = () => {
    const next = !liveVoiceMode;
    setLiveVoiceMode(next);
    if (next) {
      setVoiceEnabled(true);
      const intro =
        "I'm listening. Speak your question and I'll answer once you finish.";
      setMessages((prev) => [...prev, { role: 'assistant', text: intro, link: null }]);
      speakText(intro, { autoContinueCall: true });
    } else {
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
      recognitionRef.current?.stop?.();
      setIsListening(false);
      if (typeof window !== 'undefined') {
        window.speechSynthesis?.cancel();
      }
      setIsSpeaking(false);
    }
  };

  const handleResetChat = () => {
    if (streamTimerRef.current) clearInterval(streamTimerRef.current);
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
    setIsTyping(false);
    setIsSpeaking(false);
    setMemory({
      activeTopic: null,
      greetingIdx: 0,
      unknownIdx: 0,
    });
    setMessages([{ role: 'assistant', text: INITIAL_GREETING, link: null }]);
    setFeedback({});
    setCopiedIdx(null);
  };

  const handleCopyMessage = async (text: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(text.replace(/\*\*/g, ''));
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1600);
    } catch {
      // clipboard not available
    }
  };

  const handleFeedback = (idx: number, value: 'up' | 'down') => {
    setFeedback((prev) => {
      const next = { ...prev };
      if (next[idx] === value) delete next[idx];
      else next[idx] = value;
      return next;
    });
  };

  // Chat message ke niche diya gaya voice button click karne par hi bolega
  const handleSpeakMessage = (text: string) => {
    if (isSpeaking && typeof window !== 'undefined') {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
      return;
    }
    speakText(text, { autoContinueCall: false, force: true });
  };

  const suggestions = getContextualSuggestions(memory.activeTopic);
  const isFreshChat = messages.length <= 1;
  const voiceActive = isSpeaking || isListening;
  const fsPad = isFullScreen ? 'sm:px-[max(1rem,calc((100%-48rem)/2))]' : '';

  const statusText = isListening
    ? 'Listening...'
    : isTyping
      ? 'Typing...'
      : isSpeaking
        ? 'Speaking...'
        : 'Online';

  const circleBtn =
    'flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-700 transition hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] dark:bg-white/10 dark:text-gray-200 dark:hover:bg-white/20 cursor-pointer';

  const actionBtn =
    'flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] dark:text-gray-400 dark:hover:bg-white/10 dark:hover:text-white cursor-pointer';

  const closeAssistant = () => {
    setIsOpen(false);
    setIsFullScreen(false);
    setLiveVoiceMode(false);
    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    recognitionRef.current?.stop?.();
    if (typeof window !== 'undefined') window.speechSynthesis?.cancel();
  };

  const toggleMute = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    if (!next && typeof window !== 'undefined') {
      window.speechSynthesis?.cancel();
      setIsSpeaking(false);
    }
  };

  return (
    <div
      className={
        isOpen && isFullScreen
          ? 'fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm sm:p-6'
          : 'fixed bottom-3 right-3 z-[9999] sm:bottom-6 sm:right-6'
      }
    >
      <style>{`
        @keyframes pva-pop { from { opacity: 0; transform: translateY(16px) scale(.96); } to { opacity: 1; transform: none; } }
        @keyframes pva-msg { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes pva-ring { 0% { transform: scale(1); opacity: .5; } 100% { transform: scale(1.65); opacity: 0; } }
        .pva-pop { animation: pva-pop .28s cubic-bezier(.2,.8,.2,1); transform-origin: bottom right; }
        .pva-msg { animation: pva-msg .22s ease-out; }
        .pva-ring { animation: pva-ring 2.4s ease-out infinite; }
        .pva-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
        .pva-scroll::-webkit-scrollbar-thumb { background: rgba(120,120,120,.35); border-radius: 999px; }
        .pva-hide-scroll { scrollbar-width: none; }
        .pva-hide-scroll::-webkit-scrollbar { display: none; }
        @media (prefers-reduced-motion: reduce) {
          .pva-pop, .pva-msg, .pva-ring { animation: none !important; }
        }
      `}</style>

      {!isOpen ? (
        <button
          type="button"
          onClick={handleOpenAssistant}
          aria-label="Open Zikrullah's AI Chat & Voice Assistant"
          className="group relative inline-flex h-14 items-center rounded-full bg-[#FFAF00] p-3 text-sm font-bold text-black shadow-xl shadow-amber-500/30 transition hover:-translate-y-0.5 hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/70 cursor-pointer"
        >
          <span
            className="pva-ring pointer-events-none absolute inset-0 rounded-full bg-[#FFAF00]"
            aria-hidden="true"
          />
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-black text-[#FFAF00]">
            <Bot size={18} />
          </span>
        </button>
      ) : (
        <div
          className={`pva-pop flex flex-col overflow-hidden border shadow-2xl shadow-black/30 ${
            liveVoiceMode
              ? 'border-white/10 bg-black text-white'
              : 'border-gray-200 bg-white text-gray-900 dark:border-white/10 dark:bg-black dark:text-white'
          } ${
            isFullScreen
              ? 'h-full w-full max-w-5xl rounded-2xl sm:rounded-3xl'
              : 'h-[min(640px,calc(100dvh-5rem))] w-[calc(100vw-1.5rem)] rounded-[28px] sm:w-[420px]'
          }`}
        >
          {liveVoiceMode ? (
            /* ---------------- Live voice screen ---------------- */
            <>
              <div className="flex items-center justify-between p-4">
                <button
                  type="button"
                  onClick={toggleLiveVoiceChat}
                  aria-label="Back to chat"
                  title="Back to chat"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer"
                >
                  <MessageSquare size={17} />
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={voiceEnabled ? 'Mute voice' : 'Unmute voice'}
                  title={voiceEnabled ? 'Mute voice' : 'Unmute voice'}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer"
                >
                  {voiceEnabled ? <Volume2 size={17} /> : <VolumeX size={17} />}
                </button>
              </div>

              <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6">
                <div
                  className={`pva-orb-wrap relative h-44 w-44 sm:h-52 sm:w-52 ${
                    voiceActive ? 'is-active' : ''
                  } ${isSpeaking ? 'is-speaking' : ''}`}
                  role="img"
                  aria-label={voiceActive ? 'Voice assistant is active' : 'Voice assistant is idle'}
                >
                  <style>{`
                    .pva-orb-wrap { position: relative; display: flex; align-items: center; justify-content: center; }

                    /* soft outer glow */
                    .pva-orb-glow {
                      position: absolute; inset: -22%;
                      border-radius: 50%;
                      background: radial-gradient(circle, rgba(40,90,255,.55) 0%, rgba(40,90,255,.18) 45%, transparent 70%);
                      filter: blur(14px);
                      animation: pva-orb-breathe 5s ease-in-out infinite;
                    }

                    /* the liquid body */
                    .pva-orb-body {
                      position: relative; width: 82%; height: 82%;
                      overflow: hidden;
                      background: radial-gradient(circle at 50% 52%, #01030f 0%, #020718 52%, rgba(22,60,255,.38) 82%, #2b5dff 100%);
                      box-shadow:
                        0 0 26px 4px rgba(40,90,255,.6),
                        inset 0 0 22px 5px rgba(46,98,255,.85),
                        inset 0 0 60px 6px rgba(20,50,230,.35);
                      border-radius: 58% 42% 52% 48% / 46% 56% 44% 54%;
                      animation:
                        pva-orb-morph 9s ease-in-out infinite,
                        pva-orb-breathe 5s ease-in-out infinite;
                    }

                    /* bright blue blob (top right) and violet blob (bottom left) orbit inside */
                    .pva-orb-spin { position: absolute; inset: 0; }
                    .pva-orb-spin.a { animation: pva-orb-rot 14s linear infinite; }
                    .pva-orb-spin.b { animation: pva-orb-rot 18s linear infinite reverse; }
                    .pva-orb-blob {
                      position: absolute; border-radius: 50%; filter: blur(14px);
                    }
                    .pva-orb-blob.blue {
                      width: 46%; height: 46%; top: 6%; right: 6%;
                      background: radial-gradient(circle, #2f7bff 0%, rgba(30,100,255,.55) 45%, transparent 72%);
                    }
                    .pva-orb-blob.violet {
                      width: 40%; height: 40%; bottom: 6%; left: 8%;
                      background: radial-gradient(circle, #9a55ff 0%, rgba(110,70,255,.55) 45%, transparent 72%);
                    }

                    /* ACTIVE: faster, bigger, beating */
                    .pva-orb-wrap.is-active .pva-orb-body {
                      animation:
                        pva-orb-morph 2.6s ease-in-out infinite,
                        pva-orb-beat .85s ease-in-out infinite;
                    }
                    .pva-orb-wrap.is-speaking .pva-orb-body { animation-duration: 2.2s, .7s; }
                    .pva-orb-wrap.is-active .pva-orb-glow { animation: pva-orb-beat .85s ease-in-out infinite; }
                    .pva-orb-wrap.is-active .pva-orb-spin.a { animation-duration: 4.5s; }
                    .pva-orb-wrap.is-active .pva-orb-spin.b { animation-duration: 6s; }

                    @keyframes pva-orb-morph {
                      0%, 100% { border-radius: 58% 42% 52% 48% / 46% 56% 44% 54%; }
                      25%      { border-radius: 46% 54% 44% 56% / 58% 44% 56% 42%; }
                      50%      { border-radius: 54% 46% 58% 42% / 44% 52% 48% 56%; }
                      75%      { border-radius: 44% 56% 48% 52% / 54% 46% 54% 46%; }
                    }
                    @keyframes pva-orb-rot { to { transform: rotate(360deg); } }
                    @keyframes pva-orb-breathe {
                      0%, 100% { transform: scale(1); }
                      50%      { transform: scale(1.04); }
                    }
                    @keyframes pva-orb-beat {
                      0%, 100% { transform: scale(1); }
                      30%      { transform: scale(1.1); }
                      60%      { transform: scale(.97); }
                    }

                    @media (prefers-reduced-motion: reduce) {
                      .pva-orb-glow, .pva-orb-body, .pva-orb-spin { animation: none !important; }
                    }
                  `}</style>

                  <span className="pva-orb-glow" aria-hidden="true" />
                  <div className="pva-orb-body" aria-hidden="true">
                    <span className="pva-orb-spin a">
                      <span className="pva-orb-blob blue" />
                    </span>
                    <span className="pva-orb-spin b">
                      <span className="pva-orb-blob violet" />
                    </span>
                  </div>
                </div>

                <div className="min-h-[3.5rem] max-w-xs text-center" aria-live="polite">
                  <p className="text-sm font-semibold text-white">
                    {isSpeaking
                      ? 'Speaking...'
                      : isListening
                        ? 'Listening...'
                        : isTyping
                          ? 'Thinking...'
                          : 'Tap the mic to talk'}
                  </p>
                  {isListening && input && (
                    <p className="mt-1 line-clamp-2 text-xs text-gray-400">{input}</p>
                  )}
                </div>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2 p-3 pb-4"
              >
                <div className="flex h-12 min-w-0 flex-1 items-center rounded-full bg-white/10 px-4">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    aria-label="Type your question"
                    placeholder="Ask Zikrullah's AI"
                    className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
                  />
                </div>
                <button
                  type="button"
                  onClick={toggleSingleMic}
                  aria-label={isListening ? 'Stop and send' : 'Start talking'}
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer ${
                    isListening ? 'bg-red-500 hover:bg-red-600' : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  {isListening ? <Mic size={19} /> : <MicOff size={19} />}
                </button>
                <button
                  type="button"
                  onClick={toggleLiveVoiceChat}
                  aria-label="End voice chat"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black transition hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer"
                >
                  <X size={20} />
                </button>
              </form>
            </>
          ) : (
            /* ---------------- Chat screen ---------------- */
            <>
              <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-4">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">AI Assistant</p>
                  <p className="truncate text-[11px] text-gray-500 dark:text-gray-400" aria-live="polite">
                    {statusText}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={toggleMute}
                    title={voiceEnabled ? 'Mute voice' : 'Unmute voice'}
                    aria-label={voiceEnabled ? 'Mute voice' : 'Unmute voice'}
                    className={circleBtn}
                  >
                    {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetChat}
                    title="Reset conversation"
                    aria-label="Reset conversation"
                    className={circleBtn}
                  >
                    <RotateCcw size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsFullScreen((prev) => !prev)}
                    title={isFullScreen ? 'Exit full screen' : 'Expand full screen'}
                    aria-label={isFullScreen ? 'Exit full screen' : 'Expand full screen'}
                    className={`${circleBtn} hidden sm:flex`}
                  >
                    {isFullScreen ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                  </button>
                  <button
                    type="button"
                    onClick={closeAssistant}
                    aria-label="Close assistant"
                    className={circleBtn}
                  >
                    <X size={17} />
                  </button>
                </div>
              </div>

              {/* Conversation */}
              <div
                className={`pva-scroll flex-1 space-y-6 overflow-y-auto px-4 py-4 ${fsPad} ${
                  isFullScreen ? 'text-base' : 'text-[15px]'
                }`}
              >
                {messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  const isStreamingThis = isTyping && idx === messages.length - 1 && !isUser;

                  if (isUser) {
                    return (
                      <div key={idx} className="pva-msg flex justify-end">
                        <div className="max-w-[85%] rounded-3xl bg-[#FFAF00] px-4 py-2.5 font-medium leading-snug text-black">
                          {msg.text}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={idx} className="pva-msg">
                      <div className="leading-7 text-gray-900 dark:text-gray-100">
                        {renderFormattedText(msg.text)}
                        {isStreamingThis && (
                          <span className="ml-1 inline-block h-4 w-1.5 animate-pulse bg-[#FFAF00] align-middle" />
                        )}
                      </div>

                      {msg.link && (
                        <div className="mt-3">
                          <Link
                            href={msg.link.href}
                            onClick={() => {
                              setIsOpen(false);
                              setIsFullScreen(false);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-[#FFAF00]/60 bg-[#FFAF00]/10 px-3.5 py-1.5 text-xs font-semibold text-amber-700 transition hover:bg-[#FFAF00] hover:text-black dark:text-[#FFAF00] dark:hover:text-black"
                          >
                            {msg.link.label}
                            <ArrowUpRight size={13} />
                          </Link>
                        </div>
                      )}

                      {!isStreamingThis && msg.text && (
                        <div className="-ml-2 mt-2 flex items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(msg.text, idx)}
                            title="Copy"
                            aria-label="Copy reply"
                            className={actionBtn}
                          >
                            {copiedIdx === idx ? (
                              <Check size={16} className="text-emerald-500" />
                            ) : (
                              <Copy size={16} />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFeedback(idx, 'up')}
                            title="Good reply"
                            aria-label="Good reply"
                            aria-pressed={feedback[idx] === 'up'}
                            className={`${actionBtn} ${
                              feedback[idx] === 'up' ? '!text-amber-600 dark:!text-[#FFAF00]' : ''
                            }`}
                          >
                            <ThumbsUp
                              size={16}
                              className={feedback[idx] === 'up' ? 'fill-current' : ''}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFeedback(idx, 'down')}
                            title="Bad reply"
                            aria-label="Bad reply"
                            aria-pressed={feedback[idx] === 'down'}
                            className={`${actionBtn} ${
                              feedback[idx] === 'down' ? '!text-red-500' : ''
                            }`}
                          >
                            <ThumbsDown
                              size={16}
                              className={feedback[idx] === 'down' ? 'fill-current' : ''}
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSpeakMessage(msg.text)}
                            title={isSpeaking ? 'Stop' : 'Read aloud'}
                            aria-label={isSpeaking ? 'Stop reading' : 'Read aloud'}
                            className={actionBtn}
                          >
                            <Volume2 size={16} />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Fresh chat: suggestion cards */}
                {isFreshChat && (
                  <div className="pva-msg pt-2">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {suggestions.map((question) => (
                        <button
                          key={question}
                          type="button"
                          onClick={() => handleSend(question)}
                          className="rounded-2xl border border-gray-200 px-3.5 py-3 text-left text-[13px] font-medium text-gray-700 transition hover:border-[#FFAF00] hover:bg-[#FFAF00]/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] dark:border-white/10 dark:text-gray-200 dark:hover:border-[#FFAF00] cursor-pointer"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div ref={listEndRef} />
              </div>

              {/* Follow-up chips */}
              {!isFreshChat && (
                <div className={`pva-hide-scroll flex gap-2 overflow-x-auto px-3 pb-2 ${fsPad}`}>
                  {suggestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => handleSend(question)}
                      className="shrink-0 whitespace-nowrap rounded-full border border-gray-300 px-3 py-1.5 text-[11px] font-medium text-gray-700 transition hover:border-[#FFAF00] hover:text-amber-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] dark:border-white/15 dark:text-gray-200 dark:hover:text-[#FFAF00] cursor-pointer"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className={`px-3 pb-3 pt-1 ${fsPad}`}>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="flex items-center gap-1 rounded-full bg-gray-100 p-1.5 pl-4 transition focus-within:ring-2 focus-within:ring-[#FFAF00]/50 dark:bg-[#1c1c1c]"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    aria-label="Type your question"
                    placeholder={isListening ? 'Listening to your voice...' : 'Ask anything about Zikrullah'}
                    className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-gray-500 dark:placeholder:text-gray-500"
                  />

                  <button
                    type="button"
                    onClick={toggleSingleMic}
                    title={isListening ? 'Done speaking — send now' : 'Speak your question'}
                    aria-label={isListening ? 'Stop and send' : 'Speak your question'}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFAF00] cursor-pointer ${
                      isListening
                        ? 'animate-pulse bg-red-500 text-white'
                        : 'text-gray-700 hover:bg-black/5 dark:text-gray-200 dark:hover:bg-white/10'
                    }`}
                  >
                    {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                  </button>

                  {input.trim() ? (
                    <button
                      key="send"
                      type="submit"
                      disabled={isTyping}
                      aria-label="Send message"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFAF00] text-black transition hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 disabled:opacity-40 cursor-pointer"
                    >
                      <Send size={17} />
                    </button>
                  ) : (
                    <button
                      key="voice"
                      type="button"
                      onClick={toggleLiveVoiceChat}
                      title="Start voice chat"
                      aria-label="Start voice chat"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFAF00] text-black transition hover:bg-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/60 cursor-pointer"
                    >
                      <AudioLines size={18} />
                    </button>
                  )}
                </form>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}