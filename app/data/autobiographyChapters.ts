export type BookPartId = string;

export interface BookPartMeta {
  id: BookPartId;
  roman: string;
  title: string;
  subtitle: string;
  epigraph: string;
}

export interface AutobiographyChapter {
  id: string;
  number: number;
  partId: BookPartId;
  partLabel: string;
  title: string;
  timeframe: string;
  hook: string;
  paragraphs: string[];
  quote: string;
  reflection: string;
  whatILearned: string;
  nextChapterPrompt: string;
  imageUrl: string;
  imageCaption: string;
  imageAlt: string;
}

export interface TimelineMilestone {
  dateLabel: string;
  title: string;
  detail: string;
  confirmed: boolean;
}

export interface BookMetadata {
  title: string;
  author: string;
  subtitle: string;
  locationNote: string;
  coverImageUrl: string;
  coverImageAlt: string;
  dedication: string;
  colophon: string;
  imageCredit: string;
  timelineTitle: string;
  closingTitle: string;
  closingNote: string;
  closingPhrase: string;
}

export const BOOK_META = {
  title: 'THE STORY OF MY LIFE',
  author: 'Md Zikrullah',
  subtitle: 'My Journey from Electronics to Software Development',
  locationNote: 'Hyderabad, Telangana, India',
  coverImageUrl: '/Images/hero-color.webp',
  coverImageAlt: 'Portrait of Md Zikrullah',
  dedication:
    'For my family, my teachers, and every quiet step that shaped who I am becoming.',
  colophon:
    'This memoir follows my studies at MANUU in Hyderabad and my work in IT support and software development.',
  imageCredit:
    'Illustrative photography used for editorial atmosphere; not presented as personal camera photos.',
  timelineTitle: 'Personal Timeline',
  closingTitle: 'The Story Continues...',
  closingNote:
    'In Hyderabad, I went from studying electronics to troubleshooting networks and building software.',
  closingPhrase: 'To Be Continued...',
} satisfies BookMetadata;

export const BOOK_PARTS: BookPartMeta[] = [
  {
    id: 'part-3',
    roman: 'PART I',
    title: 'DISCOVERING TECHNOLOGY',
    subtitle: 'Moving to Hyderabad, MANUU, Diploma ECE, networking, technical projects, and IT support.',
    epigraph: 'Curiosity turns everyday machines into questions worth understanding from the inside out.',
  },
  {
    id: 'part-4',
    roman: 'PART II',
    title: 'ENTERING THE TECH WORLD',
    subtitle: 'B.Tech in Computer Science & Engineering, three years of study, internship, and software development.',
    epigraph: 'Software becomes meaningful when logic meets empathy and real-world utility.',
  },
  {
    id: 'part-5',
    roman: 'PART III',
    title: 'BEYOND THE CODE',
    subtitle: 'Challenges, ambitions, entrepreneurial ideas, character, and an open horizon.',
    epigraph: 'A life is never finished while new questions and new pages remain.',
  },
];

export const PERSONAL_TIMELINE: TimelineMilestone[] = [
  {
    dateLabel: 'MANUU, Hyderabad',
    title: 'Admission in Diploma ECE',
    detail: 'Moved to Hyderabad and enrolled in Diploma in Electronics & Communication Engineering at Maulana Azad National Urdu University.',
    confirmed: true,
  },
  {
    dateLabel: 'Diploma Years',
    title: 'Computer Networking & Technical Projects',
    detail: 'Developed interest in computer networking and completed technical projects during Diploma.',
    confirmed: true,
  },
  {
    dateLabel: 'IT Support (6 Months)',
    title: 'First Job — IT Support Engineer',
    detail: 'Gained six months of hands-on professional experience as an IT Support Engineer.',
    confirmed: true,
  },
  {
    dateLabel: 'B.Tech CSE',
    title: 'New Academic Beginning in Computer Science',
    detail: 'Entered B.Tech in Computer Science & Engineering.',
    confirmed: true,
  },
  {
    dateLabel: 'B.Tech (3 Years)',
    title: 'Three Years of Learning Technology',
    detail: 'Three years of building technical depth across software and computing.',
    confirmed: true,
  },
  {
    dateLabel: 'Internship & Beyond',
    title: 'Software Development & Ongoing Journey',
    detail: 'Began professional software development experience via internship and continued building.',
    confirmed: true,
  },
];

export const INITIAL_CHAPTERS: AutobiographyChapter[] = [
  // PART I — DISCOVERING TECHNOLOGY
  {
    id: 'ch-10',
    number: 1,
    partId: 'part-3',
    partLabel: 'PART I — DISCOVERING TECHNOLOGY',
    title: 'A New City — Hyderabad',
    timeframe: 'Move to Hyderabad',
    hook: 'Arriving in Hyderabad opened a city of scale, ambition, and new possibilities.',
    paragraphs: [
      'When I moved to Hyderabad, two things changed at once. I had to find my way around a new city and decide what I wanted to study. For me, those two stories meet on a university campus.',
    ],
    quote: 'A new city stretches your comfort zone—and expands what you believe is possible.',
    reflection: 'Living away from home sharpens independence and self-reliance.',
    whatILearned: 'New environments force you to grow faster and observe more carefully.',
    nextChapterPrompt: 'In Hyderabad, my academic path connected with MANUU.',
    imageUrl: '/story/charminar.jpg',
    imageCaption: 'Charminar, Hyderabad. Photograph by Mukesh721.',
    imageAlt: 'The minarets and central arch of Charminar in Hyderabad',
  },
  {
    id: 'ch-11',
    number: 2,
    partId: 'part-3',
    partLabel: 'PART I — DISCOVERING TECHNOLOGY',
    title: 'My Journey at MANUU',
    timeframe: 'MANUU, Hyderabad',
    hook: 'At Maulana Azad National Urdu University (MANUU) in Hyderabad, college life took on a technical identity.',
    paragraphs: [
      'At Maulana Azad National Urdu University, I began studying electronics alongside people who were figuring out the same circuits and signals. A question from a classmate could send me back to a diagram I thought I understood.',
    ],
    quote: 'Campus years are where curiosity meets real technical discipline.',
    reflection: 'Being surrounded by learners and technical labs shifts how you think about your future.',
    whatILearned: 'Show up to learn actively—not just to pass exams.',
    nextChapterPrompt: 'At MANUU, my focus centered on Diploma in Electronics & Communication.',
    imageUrl: '/story/photo-1562774053-701939374585.jpg',
    imageCaption: 'University architecture framing years of technical discovery.',
    imageAlt: 'University campus building and walkway',
  },
  {
    id: 'ch-12',
    number: 3,
    partId: 'part-3',
    partLabel: 'PART I — DISCOVERING TECHNOLOGY',
    title: 'Diploma in Electronics & Communication',
    timeframe: 'Diploma ECE at MANUU',
    hook: 'Electronics and Communication introduced me to signals, circuits, and how hardware communicates.',
    paragraphs: [
      'Before my diploma, I could look at a device and describe what it did. Studying electronics gave me a different way to look at it. I could follow a signal through the components and ask what each one contributed.',
    ],
    quote: 'Understanding electronics teaches you that every digital action rests on physical principles.',
    reflection: 'Hardware fundamentals give a software mind a grounded sense of how systems run.',
    whatILearned: 'Clear fundamentals make complex systems far less mysterious.',
    nextChapterPrompt: 'Within electronics and communication, one area stood out especially strongly: computer networking.',
    imageUrl: '/story/photo-1518770660439-4636190af475.jpg',
    imageCaption: 'Circuitry and electronic components—where hardware curiosity deepened.',
    imageAlt: 'Close-up of electronic circuit board components',
  },
  {
    id: 'ch-13',
    number: 4,
    partId: 'part-3',
    partLabel: 'PART I — DISCOVERING TECHNOLOGY',
    title: 'Discovering Computer Networking',
    timeframe: 'Diploma Years',
    hook: 'Learning how devices talk across networks revealed the invisible backbone of the connected world.',
    paragraphs: [
      'How does a message get from one machine to another? During my diploma, I began following that question from an IP address to the route a packet takes. Suddenly the cables between devices seemed as interesting as the devices themselves.',
    ],
    quote: 'Networking showed me how isolated machines become a single connected conversation.',
    reflection: 'Once you understand how data travels, troubleshooting becomes a logical puzzle.',
    whatILearned: 'System thinking is essential whenever multiple parts must communicate reliably.',
    nextChapterPrompt: 'Theory soon turned into hands-on builds through my first technical projects.',
    imageUrl: '/story/photo-1558494949-ef010cbdcc31.jpg',
    imageCaption: 'Connected infrastructure and the logic of computer networks.',
    imageAlt: 'Network cables and server hardware in a lab',
  },
  {
    id: 'ch-14',
    number: 5,
    partId: 'part-3',
    partLabel: 'PART I — DISCOVERING TECHNOLOGY',
    title: 'My First Technical Projects',
    timeframe: 'Diploma Technical Projects',
    hook: 'Building my first technical projects turned abstract concepts into working prototypes.',
    paragraphs: [
      'A circuit diagram looks so certain on paper. Once I started wiring my own projects, I had to work out why the result in front of me differed from the one I expected.',
    ],
    quote: 'A project is finished only when it survives real testing and honest debugging.',
    reflection: 'Building something end-to-end teaches more in weeks than passive reading does in months.',
    whatILearned: 'Patience during debugging is the price of every working build.',
    nextChapterPrompt: 'Those practical technical skills led straight into my first job in IT support.',
    imageUrl: '/story/photo-1581092160607-ee22621dd758.jpg',
    imageCaption: 'Hands-on technical prototyping and practical problem solving.',
    imageAlt: 'Engineer working on technical hardware and testing equipment',
  },
  {
    id: 'ch-15',
    number: 6,
    partId: 'part-3',
    partLabel: 'PART I — DISCOVERING TECHNOLOGY',
    title: 'My First Job — IT Support Engineer',
    timeframe: 'Six Months Experience',
    hook: 'Stepping into my first role as an IT Support Engineer for six months showed me real workplace responsibility.',
    paragraphs: [
      'In IT support, a technical problem came with a person waiting to get back to work. For six months, my job was to listen, narrow down the cause and explain what I could do next.',
    ],
    quote: 'In IT support, calm communication is just as important as technical skill.',
    reflection: 'Helping real users taught me empathy and clear problem diagnosis.',
    whatILearned: 'Real-world operations demand reliability, calm focus, and clear documentation.',
    nextChapterPrompt: 'Part II begins as I take a major step into B.Tech Computer Science & Engineering.',
    imageUrl: '/story/photo-1531482615713-2afd69097998.jpg',
    imageCaption: 'Solving everyday technical challenges in an IT support role.',
    imageAlt: 'Technical support and workstation collaboration',
  },

  // PART II — ENTERING THE TECH WORLD
  {
    id: 'ch-16',
    number: 7,
    partId: 'part-4',
    partLabel: 'PART II — ENTERING THE TECH WORLD',
    title: 'A New Beginning — B.Tech CSE',
    timeframe: 'B.Tech CSE Start',
    hook: 'Entering B.Tech in Computer Science & Engineering marked a decisive pivot toward software.',
    paragraphs: [
      'After IT support I wanted to understand how the programs people depended on were built. I enrolled in B.Tech Computer Science and Engineering, where I began studying algorithms and writing more code.',
    ],
    quote: 'A new degree is a new lens—and B.Tech CSE put software at the center.',
    reflection: 'Choosing to commit deeply to computer science felt like aligning effort with genuine interest.',
    whatILearned: 'Bold transitions require clear focus on the skills that matter most.',
    nextChapterPrompt: 'Over three years of B.Tech study, the foundation grew layer by layer.',
    imageUrl: '/story/photo-1517694712202-14dd9538aa97.jpg',
    imageCaption: 'Code editor and computer science study—building software foundations.',
    imageAlt: 'Laptop showing programming code on a desk',
  },
  {
    id: 'ch-17',
    number: 8,
    partId: 'part-4',
    partLabel: 'PART II — ENTERING THE TECH WORLD',
    title: 'Three Years of Learning',
    timeframe: 'Three Years of B.Tech',
    hook: 'Three years of learning technology meant writing code, breaking builds, and learning how systems fit together.',
    paragraphs: [
      'Over three years, I learned to follow a request through a web application. A click in the browser could lead to a server, a database query and a small change on the screen.',
    ],
    quote: 'Three years of steady practice turns unfamiliar syntax into fluent problem solving.',
    reflection: 'Progress in software is rarely overnight; it compounds across hundreds of hours at the keyboard.',
    whatILearned: 'Understand why a tool works, not just how to copy a snippet.',
    nextChapterPrompt: 'Classroom and self-driven learning soon met real industry work in my first internship.',
    imageUrl: '/story/photo-1461749280684-dccba630e2f6.jpg',
    imageCaption: 'Three years of coding, debugging, and learning modern software stacks.',
    imageAlt: 'Programming code displayed on a monitor',
  },
  {
    id: 'ch-18',
    number: 9,
    partId: 'part-4',
    partLabel: 'PART II — ENTERING THE TECH WORLD',
    title: 'My First Internship',
    timeframe: 'Beginning of Software Development Experience',
    hook: 'My first internship was where software development stopped being theoretical and became real.',
    paragraphs: [
      'My internship changed what it meant to finish a piece of code. It had to fit into an existing project, make sense to the next developer and stand up to feedback from the team.',
    ],
    quote: 'An internship bridges the gap between knowing syntax and shipping real features.',
    reflection: 'Receiving code feedback early teaches humility and cleaner engineering habits.',
    whatILearned: 'Readable, maintainable code matters far more than clever tricks.',
    nextChapterPrompt: 'From internship experience, I stepped more fully into the role of a Software Developer.',
    imageUrl: '/story/photo-1522071820081-009f0129c71c.jpg',
    imageCaption: 'Collaborating and shipping real software during early industry experience.',
    imageAlt: 'Developers collaborating with laptops in an office',
  },
  {
    id: 'ch-19',
    number: 10,
    partId: 'part-4',
    partLabel: 'PART II — ENTERING THE TECH WORLD',
    title: 'Becoming a Software Developer',
    timeframe: 'Software Development Craft',
    hook: 'Becoming a software developer meant thinking in terms of user flow, architecture, and reliability.',
    paragraphs: [
      'As a software developer I often start with the person using the application. What do they expect when they press a button? That question follows me from the layout on a small screen to the API behind it.',
    ],
    quote: 'A software developer turns abstract requirements into calm, usable reality.',
    reflection: 'Good engineering feels invisible to the user because everything simply works.',
    whatILearned: 'Clarity in architecture saves hours of debugging later.',
    nextChapterPrompt: 'Every project and role added up to a broader professional journey.',
    imageUrl: '/story/photo-1555066931-4365d14bab8c.jpg',
    imageCaption: 'Crafting full-stack web applications and clean software interfaces.',
    imageAlt: 'Code on screen in a modern developer workspace',
  },
  {
    id: 'ch-20',
    number: 11,
    partId: 'part-4',
    partLabel: 'PART II — ENTERING THE TECH WORLD',
    title: 'My Professional Journey',
    timeframe: 'Ongoing Career & Builds',
    hook: 'My professional journey has been shaped by adaptability—moving from hardware and networking to full-stack web engineering.',
    paragraphs: [
      'I still use habits I picked up in electronics and IT support. When an application fails, I trace the path of a request much as I once traced a signal through a circuit.',
    ],
    quote: 'An unconventional path often gives you a wider lens on technology.',
    reflection: 'Every prior chapter—even ones that seemed separate—remains useful in software.',
    whatILearned: 'Keep learning, keep shipping, and stay adaptable as tools evolve.',
    nextChapterPrompt: 'Part III explores what lies beyond code: challenges, ambitions, ideas, and the future.',
    imageUrl: '/story/photo-1497366216548-37526070297c.jpg',
    imageCaption: 'Modern workspace energy and ongoing professional growth.',
    imageAlt: 'Minimalist modern office interior with natural light',
  },

  // PART III — BEYOND THE CODE
  {
    id: 'ch-21',
    number: 12,
    partId: 'part-5',
    partLabel: 'PART III — BEYOND THE CODE',
    title: 'Challenges, Failures & Lessons',
    timeframe: 'Reflections on Resilience',
    hook: 'Not every plan goes smoothly—and the hardest moments often teach the clearest lessons.',
    paragraphs: [
      'Each time I changed fields, I had to get comfortable being a beginner again. Experience in networking helped me understand a web request, but I still had to learn how to write the application receiving it.',
    ],
    quote: 'Setbacks do not erase your progress; they reveal what still needs strengthening.',
    reflection: 'Honesty about struggle keeps ambition grounded in reality.',
    whatILearned: 'Resilience is built by taking the next small step even when progress feels slow.',
    nextChapterPrompt: 'Through those lessons, my dreams and ambitions became clearer.',
    imageUrl: '/story/photo-1464822759023-fed622ff2c3b.jpg',
    imageCaption: 'Steep terrain and clear skies—lessons in persistence and perspective.',
    imageAlt: 'Mountain ridge under dramatic sky',
  },
  {
    id: 'ch-22',
    number: 13,
    partId: 'part-5',
    partLabel: 'PART III — BEYOND THE CODE',
    title: 'My Dreams & Ambitions',
    timeframe: 'Looking Forward',
    hook: 'My ambitions are rooted in building meaningful work, growing continuously, and standing on my own merit.',
    paragraphs: [
      'I want to build software that people choose to use again. That ambition shapes what I study next and how carefully I look at the small frustrations someone might encounter in my work.',
    ],
    quote: 'Ambition means aiming high while staying honest about the daily work required.',
    reflection: 'Clear goals give direction, while openness keeps you ready for unexpected opportunities.',
    whatILearned: 'Big dreams need patient, unglamorous execution.',
    nextChapterPrompt: 'One way those ambitions take shape is through entrepreneurship and business ideas.',
    imageUrl: '/story/photo-1507525428034-b723cf961d3e.jpg',
    imageCaption: 'Open horizon symbolizing future goals and possibilities.',
    imageAlt: 'Calm ocean horizon at dusk',
  },
  {
    id: 'ch-23',
    number: 14,
    partId: 'part-5',
    partLabel: 'PART III — BEYOND THE CODE',
    title: 'Entrepreneurship & Business Ideas',
    timeframe: 'Building & Exploring Ideas',
    hook: 'Beyond writing code for existing systems, I am drawn to spotting gaps and building useful ventures.',
    paragraphs: [
      'When I think about starting a business, I keep coming back to the tasks people repeat every day. Which ones take a local business owner too long? Where could a small web application save them time?',
    ],
    quote: 'Every useful product starts by noticing a real problem someone wishes was solved.',
    reflection: 'Entrepreneurship rewards clarity, speed of learning, and listening to users.',
    whatILearned: 'Start simple, ship something real, and refine from actual feedback.',
    nextChapterPrompt: 'Behind every project and venture is a deeper question: who do I want to become?',
    imageUrl: '/story/photo-1552664730-d307ca884978.jpg',
    imageCaption: 'Planning, sketching ideas, and turning concepts into ventures.',
    imageAlt: 'Team planning and reviewing notes around a table',
  },
  {
    id: 'ch-24',
    number: 15,
    partId: 'part-5',
    partLabel: 'PART III — BEYOND THE CODE',
    title: 'The Person I Want to Become',
    timeframe: 'Character & Values',
    hook: 'More than any title, I care about the character I bring into every room and every project.',
    paragraphs: [
      'I think about the kind of colleague I would want beside me when a project goes wrong. Someone who admits a mistake, listens carefully and stays to help fix it. That is the person I want to be.',
    ],
    quote: 'Skills open doors, but character decides how you stay in the room.',
    reflection: 'Success feels hollow if it costs your principles or the people who care about you.',
    whatILearned: 'Who you are becoming matters just as much as what you build.',
    nextChapterPrompt: 'And so, this autobiography reaches its final open page...',
    imageUrl: '/story/photo-1499750310107-5fef28a66643.jpg',
    imageCaption: 'A quiet desk and an open notebook—shaping character one day at a time.',
    imageAlt: 'Notebook and coffee on a wooden desk',
  },
  {
    id: 'ch-25',
    number: 16,
    partId: 'part-5',
    partLabel: 'PART III — BEYOND THE CODE',
    title: 'The Story Continues...',
    timeframe: 'To Be Continued',
    hook: 'I am still learning where this work will take me.',
    paragraphs: [
      'My electronics diploma at MANUU led me to networking and IT support. Studying computer science opened the door to software development.',
      'The pages ahead are still unwritten, and that is what makes the journey exciting.',
    ],
    quote: 'The best chapters are often the ones you are still learning how to write.',
    reflection: 'Looking back helps me appreciate how far I have come; looking forward keeps me moving.',
    whatILearned: 'My story is still in progress—and every day is a chance to write a better line.',
    nextChapterPrompt: 'To Be Continued...',
    imageUrl: '/story/photo-1500530855697-b586d89ba3ee.jpg',
    imageCaption: 'The horizon remains open—the story continues.',
    imageAlt: 'Road stretching toward a warm horizon',
  },
];
