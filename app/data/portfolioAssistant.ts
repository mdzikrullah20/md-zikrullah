import { projects } from './portfolioProjects';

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
  education: 'B.Tech in Computer Science (2023 - 2026), RGPV, Bhopal, India',
  certification:
    'Full-Stack Web Development Certificate — Udemy (Dec 2024): React.js, Node.js, Express.js, Tailwind CSS, Bootstrap',
};

const otherProjects = {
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
    'Hi! Bataiye main kaise help kar sakti hoon?',
    'Hello! Portfolio explore karna hai ya kisi project ke baare mein poochhna hai?',
  ],
  hindi: [
    'नमस्ते! 👋 आप ज़िकरुल्लाह के बारे में क्या जानना चाहेंगे?',
    'नमस्कार! बताइए मैं आपकी कैसे मदद कर सकती हूँ?',
  ],
};

const UNKNOWN_REPLIES = {
  en: [
    "I don't have that information confirmed yet, so I don't want to guess. You can ask Zikrullah directly through the contact section for an accurate answer.",
    "I'm not sure about that one, and I don't want to give you wrong details. Feel free to reach out to Zikrullah directly via the portfolio contact page.",
    "That information isn't available to me right now. You can contact Zikrullah directly for the exact details.",
  ],
  hinglish: [
    'Is baare mein mere paas confirmed information nahi hai, isliye main guess nahi karna chahti. Aap Zikrullah se directly contact section ke through pooch sakte hain.',
    'Mujhe iski exact detail abhi confirm nahi hai. Sahi answer ke liye aap Zikrullah se directly contact kar sakte hain.',
  ],
  hindi: [
    'मेरे पास इस विषय की पक्की जानकारी उपलब्ध नहीं है, इसलिए मैं अंदाज़ा नहीं लगाना चाहती। सटीक जानकारी के लिए आप ज़िकरुल्लाह से सीधे संपर्क कर सकते हैं।',
  ],
};

export const INITIAL_GREETING =
  "Hey! 👋 I'm Zikrullah's AI portfolio assistant. Ask me about his skills, projects, experience, or how to connect with him.";

export interface MemoryState {
  activeTopic: string | null;
  greetingIdx: number;
  unknownIdx: number;
}

interface AssistantResponse {
  reply: string;
  link: { label: string; href: string } | null;
  memory: MemoryState;
}

export function formatForSpeech(text = '') {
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
    link: { label: 'Contact Zikrullah', href: '/contact' },
    memory: { ...memory, unknownIdx: memory.unknownIdx + 1 },
  };
}

const portfolio = [
  ...projects.map(p => ({
    name: p.title, summary: p.description, tech: p.technologies.join(', '),
    features: p.features, url: p.liveLink, repo: p.githubLink, date: p.date,
  })),
  ...Object.values(otherProjects).map(p => ({
    ...p, features: [], url: undefined, repo: undefined, date: undefined,
  })),
];

export function getContextualSuggestions(topic: string | null) {
  if (portfolio.some(p => p.name === topic)) {
    return ['What stack did he use?', 'Tell me more', 'Show all projects', 'Get a quote'];
  }
  if (topic === 'projects') return projects.map(p => 'Tell me about ' + p.title);
  if (topic === 'experience') return ['Current role', 'Prastanda Consulting', 'First job', 'View resume'];
  if (topic === 'skills') return ['Frontend skills', 'Backend skills', 'Databases and tools', 'Show projects'];
  if (topic === 'story') return ['Childhood', 'Diploma', 'First job', 'Career goals'];
  return ['Who is Md Zikrullah?', 'His work experience', 'Show his projects', 'How can I contact him?'];
}

// Each line is a standalone fact. Keep formatted spans, names and URLs intact.
export function replyChunks(text: string) {
  return text.split(/\n+/).flatMap(line => line.split(/(?<=[!?।.])\s+(?=[A-Z\u0900-\u097F])/))
    .map(line => line.trim()).filter(Boolean);
}

export function typingFrames(text: string) {
  return replyChunks(text).flatMap((line, lineIndex) => {
    const words = line.match(/(?:\*\*[^*]+\*\*|\S)+/g) ?? [];
    const frames: string[] = [];
    for (let i = 0; i < words.length; i += 3) {
      const separator = i ? ' ' : lineIndex ? '\n' : '';
      frames.push(separator + words.slice(i, i + 3).join(' '));
    }
    return frames;
  });
}

export function generateAssistantReply(
  rawInput: string,
  memory: MemoryState
): AssistantResponse {
  const text = rawInput.trim();
  const q = text.toLowerCase().replace(/\s+/g, ' ').replace(/^(hi|hello|hey)[, ]+(?=\S)/, '');
  const lang = detectLanguage(text);

  const updatedMemory = { ...memory, activeTopic: null };

  // Keep greetings separate from questions that start with a greeting.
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

  // Casual / Fun / Jokes
  if (q.includes('joke') || q.includes('funny') || q.includes('roast')) {
    return {
      reply:
        "Why do programmers prefer dark mode? Because light attracts bugs! 😄 Anyway, want to check out Zikrullah's skills or projects?",
      link: null,
      memory: updatedMemory,
    };
  }

  const profile = DEVELOPER_PROFILE;
  const { skills, experience } = profile;
  const hi = lang !== 'en' || /btao|batao|kaha|konsa|karta|unka|inki|baare|bare me|padhai|janam/.test(q);
  const answer = (topic: string, lines: string[], href = '/resume', label = 'View résumé'): AssistantResponse => ({
    reply: lines.join('\n'),
    link: href ? { href, label } : null,
    memory: { ...memory, activeTopic: topic },
  });
  const more = /^(?:and |aur )?(?:tell me more|more(?: details?)?|details?|explain|expand|continue|batao|btao|detail(?: mein?)? (?:batao|btao)|aur|आगे|और बताओ)[.!? ]*$/.test(q);
  const detailed = more || /detail|explain|in depth|full list|विस्तार/.test(q);
  const previous = memory.activeTopic;
  const compact = q.replace(/[^a-z0-9]/g, '');
  const named = portfolio.find(p => p.name.toLowerCase().split(' / ').some(name =>
    compact.includes(name.replace(/\.(com|tv)$/, '').replace(/\s/g, ''))));
  const followUp = more || /^(?:what |which |show |its |uska |isme |is ka )?(?:tech|stack|features?|live|demo|github link|link|source code|tools|kya use|technology)/.test(q)
    || /\b(it|this project|that project|isme|usme|iska|iske)\b/.test(q);
  const project = named ?? (followUp && !/all projects|his skills/.test(q) ? portfolio.find(p => p.name === previous) : undefined);

  if (/\b(salary|ctc|girlfriend|married|relationship|net worth|password|home address|private|hobbies|hobby)\b|तनख्वाह/.test(q)) {
    return getRotatedUnknown(lang, updatedMemory);
  }
  if (project) {
    const source = /github|repo|source code/.test(q);
    const url = source ? project.repo : project.url;
    const tech = /stack|technolog|tech |built with|tools|use hua|इस्तेमाल/.test(q);
    return answer(project.name, [
      '**' + project.name + '**' + (project.date ? ' · ' + project.date : ''),
      ...(!tech ? [project.summary] : []),
      '**Tech** — ' + project.tech,
      ...(detailed || /features?/.test(q) ? project.features.map(f => '• ' + f) : []),
      ...(!url && /live|link|demo|source code|repo/.test(q) ? ['I don’t have a verified link for that.'] : []),
    ], url ?? '/#projects', url ? (source ? 'View repository' : 'Open project') : 'View projects');
  }

  if (/why should i hire|why hire|strongest skill|different from other developers/.test(q)) {
    return answer('experience', ['He works on both the interface and the server.', 'At Prastanda, he improved loading performance with lazy loading and code splitting.', 'At Labtron, he works on product pages, MySQL queries and technical SEO.']);
  }
  if (/hire|freelanc|availab|collaborat|opportunit|quote|pricing|cost|charges|budget|rate per|काम करवाना/.test(q)) {
    return answer('hire', hi
      ? ['Zikrullah naye projects aur opportunities ke liye open hain.', 'Kaam aur deadline share karein. Woh estimate aur availability confirm karenge.']
      : ['His portfolio lists him as open to new projects and roles.', 'Share the scope and deadline so he can confirm pricing and availability.'], '/quote', 'Get a quote');
  }
  if (/linkedin|linked in|लिंक्डइन/.test(q)) return answer('contact', ['Find **Md Zikrullah** on LinkedIn.'], 'https://www.linkedin.com/in/md-zikrullah/', 'Open LinkedIn');
  if (/github|git hub|गिटहब/.test(q)) return answer('contact', ['**GitHub** — @mdzikrullah20'], profile.github, 'View GitHub');
  if (/twitter|x\.com/.test(q)) return answer('contact', ['**X** — @MdZikru57949319'], 'https://x.com/MdZikru57949319', 'Open X');
  if (/contact|e-?mail|phone|mobile|number|reach him|connect with|sampark|संपर्क|ईमेल|फोन/.test(q)) {
    return answer('contact', ['**Email** — ' + profile.email, '**Phone** — ' + profile.phone], '/contact', 'Contact Zikrullah');
  }
  if (/resume|résumé|\bcv\b|रिज्यूमे/.test(q)) return answer('resume', [hi ? 'Yahan unka résumé dekh ya download kar sakte hain.' : 'You can view or download his résumé here.']);
  if (/service|what can he build|what does he offer/.test(q)) {
    return answer('services', ['Websites, full-stack apps and e-commerce stores.', 'He also builds APIs, redesigns interfaces and improves page speed.'], '/services', 'Explore services');
  }

  const story = (lines: string[]) => answer('story', lines, '/story', 'Read his story');
  if (/\bage\b|how old|umar|umr|birthday|birth date|date of birth|\bdob\b|when.*born|janam kab|kab.*janam|उम्र|जन्मदिन/.test(q)) {
    const today = new Date();
    const age = today.getFullYear() - 2004 - Number(today.getMonth() * 100 + today.getDate() < 320);
    return story(hi ? ['Unka janam **20 April 2004** ko hua tha.', 'Unki umar **' + age + ' saal** hai.']
      : ['He was born on **20 April 2004**.', 'He is **' + age + ' years old**.']);
  }
  if (/born|birthplace|hometown|originally|where.*from|kaha[n]? se|gaon|village|bihar|darbhanga|janam|जन्म|कहाँ से/.test(q)) {
    return story(hi ? ['Zikrullah **Harsingpur, Darbhanga, Bihar** se hain.', 'Ab woh Hyderabad mein rehte hain.']
      : ['He grew up in **Harsingpur, Darbhanga, Bihar**.', 'He is now based in Hyderabad.']);
  }
  if (/location|based|where.*liv[e]|city|kaha[n]? (reht|rah)|hyderabad|कहाँ रहते/.test(q)) return story(['**' + profile.location + '**']);
  if (/childhood|school|class (6|10)|punjab|bachpan|बचपन|स्कूल/.test(q)) {
    return story(hi ? ['Unka bachpan Bihar mein beeta.', 'Ek saal Punjab mein padhne ke baad unhone Class 6 se padhai dobara shuru ki.', 'Class 10 mein unki First Division aayi.']
      : ['He grew up in Bihar and spent a year studying in Punjab.', 'He resumed school in Class 6 and passed Class 10 with First Division.']);
  }
  if (/first job|it support|pehli (job|naukri)|पहली नौकरी/.test(q)) return story([hi ? 'Unki pehli job **IT Support Engineer** ki thi.' : 'His first job was as an **IT Support Engineer**.', hi ? 'Unhone chhe mahine IT support mein kaam kiya.' : 'He spent six months in IT support.']);
  if (/\bfamily\b|parivar|परिवार/.test(q)) return story(['His family roots are in Harsingpur, Darbhanga, Bihar.', 'He credits his family and teachers for supporting him through his early years.']);
  if (/\bstory\b|journey|life|struggle|autobiography|safar|kahani|कहानी|सफर/.test(q) || (more && previous === 'story')) {
    return story(hi ? ['Zikrullah Bihar ke Darbhanga se Hyderabad aaye.', 'MANUU mein electronics padhte waqt unka interest networking mein badha.', 'IT support ke baad unhone Computer Science aur software development ki taraf rukh kiya.']
      : ['Zikrullah moved from Darbhanga, Bihar, to Hyderabad.', 'At MANUU, an electronics diploma sparked his interest in computer networking.', 'After six months in IT support, he moved into computer science and software development.']);
  }
  if (/goals?|ambition|dream|entrepreneur|aim|sapna|लक्ष्य/.test(q)) return story(['He wants to build useful software and grow as a full-stack engineer.', 'His memoir also describes an interest in starting a business around problems he sees.']);
  if (/achievements?|accomplishments?/.test(q)) return answer('experience', ['At Prastanda, his résumé reports a **30% improvement in application performance** through lazy loading and code splitting.', 'He also reports **25% better SEO visibility** after adding structured data and server-side rendering.', profile.certification]);
  if (/education|degree|college|university|diploma|manuu|ece\b|rgpv|b\.?tech|stud(y|ied|ies)|qualification|certif|padhai|पढ़ाई|शिक्षा/.test(q) || (more && previous === 'education')) {
    return answer('education', ['**Diploma** — Electronics & Communication Engineering, MANUU, Hyderabad.', '**Degree** — ' + profile.education, '**Certificate** — ' + profile.certification]);
  }

  if (/\bteam\b/.test(q)) return answer('team', ['**Aarav Verma** — UI/UX and brand design', '**Sameer Khan** — Backend and DevOps', '**Rohan Mehta** — Frontend development'], '/#team', 'Meet the team');
  if (/\bblog\b|articles?/.test(q)) return answer('blog', ['His blog lists upcoming articles on Next.js, React and databases.'], '/blog', 'View blog');
  if (/role in (these|his|the) projects/.test(q)) return answer('projects', ['His portfolio shows work on responsive interfaces, API integration and real-time features.', 'The project cards list the technologies and features for each app.'], '/#projects', 'View projects');
  const all = /everything|full profile|complete profile|all about|puri detail|sab kuch|पूरी जानकारी/.test(q) || (more && previous === 'about');
  if (!all && !/projects?|experience/.test(q)) {
    if (/frontend skills?|front.end skills?/.test(q)) return answer('skills', ['**Frontend** — ' + skills.frontend]);
    if (/backend skills?|back.end skills?/.test(q)) return answer('skills', ['**Backend** — ' + skills.backend]);
    if (/programming languages?|what languages?/.test(q)) return answer('skills', ['**Languages** — ' + skills.languages]);
    if (/full[ -]?stack/.test(q)) return answer('skills', ['He builds **full-stack web applications**.', '**Frontend** — React, Next.js and TypeScript.', '**Backend** — Node.js, PHP, Python, MySQL and MongoDB.']);
  }
  const lines: string[] = [];
  const topics: string[] = [];
  const add = (topic: string, facts: string[]) => { topics.push(topic); lines.push(...facts); };
  if (all) add('about', ['**Md Zikrullah** — Full-stack software engineer based in Hyderabad.', profile.education]);
  const job = experience.find(e => q.includes(e.company.split(' ')[0].toLowerCase()));
  const current = /current (company|role|job|work|position)|where.*work|employer|kaha[n]?.*kaam|कहाँ काम/.test(q);
  if (all || job || current || /internship|intern\b|work experience|career history|companies|company|jobs?|\bexperience\b(?! with)|anubhav|अनुभव|नौकरी/.test(q) || (more && previous === 'experience')) {
    const roles = job ? [job] : current ? experience.slice(0, 1) : /intern/.test(q) ? experience.slice(-1) : experience;
    if (/how (many|long|much)|kitn[aei]|years of/.test(q)) {
      lines.push(hi ? 'Unka software development ka safar January 2025 mein internship se shuru hua.' : 'His first listed software role started in January 2025. His résumé lists these periods separately.');
    }
    add('experience', roles.flatMap(e => [
      '**' + e.company + '** — ' + e.role + ' (' + e.period + ')',
      ...(detailed || roles.length === 1 ? [e.summary] : []),
    ]));
  }
  if (all || /skills?|languages?|tech stack|technologies does he|expertise|स्किल|तकनीक/.test(q) || (more && previous === 'skills')) {
    add('skills', ['**Languages** — ' + skills.languages, '**Frontend** — ' + skills.frontend, '**Backend** — ' + skills.backend,
      '**Databases** — MySQL, MongoDB', ...(detailed ? ['**Tools** — ' + skills.databasesAndTools.split(', ').slice(2).join(', ')] : [])]);
  }
  if (all || /projects?|portfolio work|what has he built|kya banaya|प्रोजेक्ट/.test(q) || (more && previous === 'projects')) {
    const latest = Math.max(...projects.map(p => Date.parse(p.date)));
    const filter = /\b(react|next|typescript|tailwind|node|stripe|postgresql|socket)\b/.exec(q)?.[1];
    const list = projects.filter(p => (!/latest|recent/.test(q) || Date.parse(p.date) === latest)
      && (!filter || p.technologies.some(t => t.toLowerCase().startsWith(filter))));
    if (!list.length) return getRotatedUnknown(lang, updatedMemory);
    add('projects', list.map(p => '**' + p.title + '** — ' + (detailed || /technologies|stack/.test(q) ? p.technologies.join(', ') : p.description)));
    if (list.length === 1) return answer(list[0].title, lines, list[0].liveLink, 'Open project');
  }
  if (topics.length) {
    if (topics.length === 1 && topics[0] === 'projects') return answer('projects', lines, '/#projects', 'View projects');
    return answer(topics.length > 1 ? 'about' : topics[0], lines);
  }
  if (/who is|about (him|md|zikrullah|me)|introduce|his background|what does he do|full name|his name|^(md )?zikrullah[?.! ]*$|kaun|\bkon\b|kya kart[ae]|bare me|baare mein|कौन|परिचय|बारे में/.test(q) && !/who (made|created)|tum kaun/.test(q)) {
    return answer('about', hi
      ? ['**Md Zikrullah** Hyderabad mein Full-Stack Software Engineer hain.', 'Woh Labtron Equipment Ltd mein kaam karte hain.', 'Unka kaam React, Next.js, PHP aur MySQL par hai.']
      : ['**Md Zikrullah** is a full-stack software engineer based in Hyderabad, India.', 'He works at Labtron Equipment Ltd.', 'He builds web apps with React, Next.js, PHP and MySQL.']);
  }
  if (/databases?|mysql|mongodb|tools|docker|aws/.test(q)) return answer('skills', ['**Databases and tools** — ' + skills.databasesAndTools]);
  if (/backend|node\.?js|php|python|express|django|fastapi/.test(q)) return answer('skills', ['**Backend** — ' + skills.backend]);
  if (/frontend|tailwind|typescript|javascript|\breact\b/.test(q) && !/why react|what is react|frontend or full-stack/.test(q)) return answer('skills', ['**Frontend** — ' + skills.frontend]);
  if (q.includes('weakness') || q.includes('weaknesses')) {
    return {
      reply:
        "I don't have enough confirmed information to judge his personal weaknesses—you can ask Zikrullah directly during a conversation or interview.",
      link: null,
      memory: updatedMemory,
    };
  }

  // Identity & Creator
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
          ? 'Main Zikrullah ka AI portfolio assistant hoon. Main unki skills, projects, experience aur contact details ke baare mein bata sakti hoon.'
          : 'I’m Zikrullah’s AI portfolio assistant. I can tell you about his skills, projects, experience, and help you connect with him.',
      link: null,
      memory: updatedMemory,
    };
  }

  // Opinions / Strengths ("Is he a good developer?", "Why should I hire him?")
  if (
    q.includes('good developer') ||
    q.includes('talented') ||
    q.includes('hardworking') ||
    q.includes('why should i hire') ||
    q.includes('different from other developers') ||
    q.includes('strong points')
  ) {
    return {
      reply:
        'Based on his documented work, Zikrullah brings full-stack execution across React, Next.js, TypeScript, Node.js, and PHP/MySQL, with practical focus on SSR performance, reusable UI architecture, and technical SEO.',
      link: { label: 'View Resume', href: '/resume' },
      memory: updatedMemory,
    };
  }

  // Skills & Technical Capabilities (short by default, detailed when asked)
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

  if (/\bai\b|machine learning|artificial intelligence/.test(q)) {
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

  // General Technical Questions (short direct answers)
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

  // Fallback for unknown queries
  return getRotatedUnknown(lang, updatedMemory);
}

