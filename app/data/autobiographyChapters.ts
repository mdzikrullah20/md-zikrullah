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
  subtitle: 'A Journey Through Childhood, Dreams, Technology and Life.',
  locationNote: 'Hyderabad, Telangana, India',
  coverImageUrl:
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=80',
  coverImageAlt: 'Cinematic horizon artwork on book cover',
  dedication:
    'For my family, my teachers, and every quiet step that shaped who I am becoming.',
  colophon:
    'This digital memoir chronicles confirmed milestones from Harsingpur, Darbhanga, Bihar through education, networking, IT support, and software engineering.',
  imageCredit:
    'Illustrative photography used for editorial atmosphere; not presented as personal camera photos.',
  timelineTitle: 'Personal Timeline',
  closingTitle: 'The Story Continues...',
  closingNote:
    'Every chapter in this book reflects a step walked so far—from Harsingpur in Darbhanga, Bihar, to Hyderabad, MANUU, electronics, networking, IT support, B.Tech CSE, and software development.',
  closingPhrase: 'To Be Continued...',
} satisfies BookMetadata;

export const BOOK_PARTS: BookPartMeta[] = [
  {
    id: 'part-1',
    roman: 'PART I',
    title: 'THE BEGINNING',
    subtitle: 'Roots in Harsingpur, Darbhanga, Bihar, family warmth, and early childhood days.',
    epigraph: 'Every great journey begins somewhere. Mine began in a small village in Darbhanga, Bihar.',
  },
  {
    id: 'part-2',
    roman: 'PART II',
    title: 'GROWING UP',
    subtitle: 'Madarsa study in Bihar, a year in Punjab, returning to school in Class 6, and Class 10.',
    epigraph: 'Growth rarely moves in a straight line; sometimes stepping back prepares you to step forward.',
  },
  {
    id: 'part-3',
    roman: 'PART III',
    title: 'DISCOVERING TECHNOLOGY',
    subtitle: 'Moving to Hyderabad, MANUU, Diploma ECE, networking, technical projects, and IT support.',
    epigraph: 'Curiosity turns everyday machines into questions worth understanding from the inside out.',
  },
  {
    id: 'part-4',
    roman: 'PART IV',
    title: 'ENTERING THE TECH WORLD',
    subtitle: 'B.Tech in Computer Science & Engineering, three years of study, internship, and software development.',
    epigraph: 'Software becomes meaningful when logic meets empathy and real-world utility.',
  },
  {
    id: 'part-5',
    roman: 'PART V',
    title: 'BEYOND THE CODE',
    subtitle: 'Challenges, ambitions, entrepreneurial ideas, character, and an open horizon.',
    epigraph: 'A life is never finished while new questions and new pages remain.',
  },
];

export const PERSONAL_TIMELINE: TimelineMilestone[] = [
  {
    dateLabel: '20 April 2004',
    title: 'Born in Harsingpur, Darbhanga, Bihar',
    detail: 'Birth and earliest family roots in Harsingpur village, Darbhanga district, Bihar.',
    confirmed: true,
  },
  {
    dateLabel: 'Childhood',
    title: 'Early School Education',
    detail: 'First school days and foundational childhood memories.',
    confirmed: true,
  },
  {
    dateLabel: 'Madarsa (2 Years)',
    title: 'Two Years of Madarsa Education in Bihar',
    detail: 'Dedicated two-year period studying at a madarsa in Bihar.',
    confirmed: true,
  },
  {
    dateLabel: 'Punjab (1 Year)',
    title: 'One Year of Education in Punjab',
    detail: 'Spent one year of schooling and life experience in Punjab.',
    confirmed: true,
  },
  {
    dateLabel: 'Class 6',
    title: 'Returned to School & Restarted Formal Schooling',
    detail: 'Came back to formal school education restarting in Class 6.',
    confirmed: true,
  },
  {
    dateLabel: 'Class 10',
    title: 'Completed Class 10 with First Division',
    detail: 'Finished secondary schooling securing First Division.',
    confirmed: true,
  },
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
  // PART I — THE BEGINNING
  {
    id: 'ch-1',
    number: 1,
    partId: 'part-1',
    partLabel: 'PART I — THE BEGINNING',
    title: 'Before the World Knew Me',
    timeframe: 'Before 20 April 2004',
    hook: 'Every great journey begins somewhere. Mine began in a small village in Darbhanga, Bihar.',
    paragraphs: [
      'Long before I had a name, a school bag, or a screen in front of me, there was a quiet village rhythm in Harsingpur, Darbhanga, Bihar—where family bonds, seasons, and simple daily routines held everything together.',
      'I never witnessed the days before my arrival, yet their echo lives in the stories passed down through family—a reminder that every individual enters an ongoing story already rich with love, expectation, and hope.',
    ],
    quote: 'Before a child takes a first breath, a whole world of care is already waiting.',
    reflection: 'Imagining where we come from grounds us before we ever chase where we are going.',
    whatILearned: 'Our earliest foundation is shaped not by what we achieve, but by the environment that welcomes us.',
    nextChapterPrompt: 'Turn the page to step into the day I arrived and the family that shaped my first steps.',
    imageUrl: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Quiet rural horizons echoing the stillness of village roots.',
    imageAlt: 'Sunlit rural landscape and open fields',
  },
  {
    id: 'ch-2',
    number: 2,
    partId: 'part-1',
    partLabel: 'PART I — THE BEGINNING',
    title: 'My Birth & Family',
    timeframe: '20 April 2004',
    hook: 'On 20 April 2004, in Harsingpur, Darbhanga, Bihar, a new chapter opened within my family.',
    paragraphs: [
      'Born on 20 April 2004 in Harsingpur, Darbhanga, Bihar, I grew up surrounded by family presence that gave me security even when life later took unfamiliar turns.',
      '[PLACEHOLDER: Add specific family memories, parents/siblings details you wish to include here.]',
    ],
    quote: 'Family is the first compass—pointing you home no matter how far you travel.',
    reflection: 'Even as years and cities change, the people who stood by you at the start carry special weight.',
    whatILearned: 'Gratitude starts with acknowledging the hands that held you first.',
    nextChapterPrompt: 'Continue to the playful, unhurried memories of early childhood.',
    imageUrl: 'https://images.unsplash.com/photo-1511895466321-472060b82851?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Warmth and togetherness—the earliest anchor of family life.',
    imageAlt: 'Warm natural light in a family setting',
  },
  {
    id: 'ch-3',
    number: 3,
    partId: 'part-1',
    partLabel: 'PART I — THE BEGINNING',
    title: 'Childhood Memories',
    timeframe: 'Early Childhood',
    hook: 'Childhood was measured in simple moments rather than clocks or calendars.',
    paragraphs: [
      'Those early years held the natural wonder of childhood—noticing small sights, playing freely, and experiencing the world directly rather than through glass screens.',
      '[PLACEHOLDER: Add your favourite childhood games, places, or moments in Harsingpur.]',
    ],
    quote: 'In childhood, ordinary afternoons feel like entire worlds.',
    reflection: 'Keeping a piece of that unhurried wonder alive helps prevent burnout in adult work.',
    whatILearned: 'Curiosity does not need to be forced; it is natural when we give ourselves room to notice.',
    nextChapterPrompt: 'Next, my first steps into a formal classroom and early school routines.',
    imageUrl: 'https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Open air and early wonder—moments before formal schedules.',
    imageAlt: 'Sunlight filtering through trees in a calm outdoor space',
  },
  {
    id: 'ch-4',
    number: 4,
    partId: 'part-1',
    partLabel: 'PART I — THE BEGINNING',
    title: 'My Early School Days',
    timeframe: 'Childhood Schooling',
    hook: 'Walking into early school meant meeting structure, notebooks, and a wider world beyond home.',
    paragraphs: [
      'During my early childhood school days, I began learning basic lessons, sitting with peers, and discovering what it meant to follow a daily routine.',
      '[PLACEHOLDER: Add early school name, favourite subject, or teacher memory if desired.]',
    ],
    quote: 'A small wooden desk and a blank notebook can hold your earliest ambitions.',
    reflection: 'Early schooling teaches patience—waiting your turn, listening, and trying again.',
    whatILearned: 'Every complex skill starts with simple, repeated fundamentals.',
    nextChapterPrompt: 'Part II begins as my learning path takes a two-year turn in a madarsa in Bihar.',
    imageUrl: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Early books and pencils—the first formal steps of learning.',
    imageAlt: 'School supplies and notebooks on a desk',
  },

  // PART II — GROWING UP
  {
    id: 'ch-5',
    number: 5,
    partId: 'part-2',
    partLabel: 'PART II — GROWING UP',
    title: 'My Madarsa Journey',
    timeframe: 'Two Years in Bihar',
    hook: 'For two years in Bihar, my education took shape inside a madarsa environment.',
    paragraphs: [
      'Spending two years in a madarsa in Bihar introduced a distinct rhythm of memorization, recitation, discipline, and moral reflection.',
      '[PLACEHOLDER: Add specific lessons, daily schedule memories, or teachers from those two years.]',
    ],
    quote: 'Discipline of mind and character shapes how you carry knowledge later in life.',
    reflection: 'Different learning spaces train different muscles—focus, memory, and humility.',
    whatILearned: 'Consistency and quiet focus are powerful habits in any tradition of learning.',
    nextChapterPrompt: 'After two years in Bihar, a new chapter opened a thousand miles away in Punjab.',
    imageUrl: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Quiet study halls and dedicated hours with books.',
    imageAlt: 'Classic books arranged on wooden shelves in warm light',
  },
  {
    id: 'ch-6',
    number: 6,
    partId: 'part-2',
    partLabel: 'PART II — GROWING UP',
    title: 'A New Chapter in Punjab',
    timeframe: 'One Year in Punjab',
    hook: 'Spending a year in Punjab meant adapting to a new place, culture, and everyday rhythm.',
    paragraphs: [
      'My one year of education in Punjab broadened my horizon early—showing me that life outside my home state had its own pace, language cadence, and way of doing things.',
      '[PLACEHOLDER: Add city/school details or memorable moments from your one year in Punjab.]',
    ],
    quote: 'Stepping into a new state teaches you how wide and varied home can feel.',
    reflection: 'Early exposure to a new region makes transitions less intimidating later on.',
    whatILearned: 'Adaptability begins when you listen closely instead of expecting everything to stay the same.',
    nextChapterPrompt: 'From Punjab, the road led back home to restart formal schooling.',
    imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'New surroundings and chapters that expand perspective.',
    imageAlt: 'Open pages and warm editorial lighting',
  },
  {
    id: 'ch-7',
    number: 7,
    partId: 'part-2',
    partLabel: 'PART II — GROWING UP',
    title: 'Returning to School',
    timeframe: 'Transition Back to Formal School',
    hook: 'Coming back to formal school meant bridging different phases of learning and finding my footing again.',
    paragraphs: [
      'Returning to school after moving between environments required re-aligning with classroom subjects, exams, and structured academic expectations.',
      '[PLACEHOLDER: Add personal thoughts on how the transition back to school felt.]',
    ],
    quote: 'Returning to a path is not starting from zero—you bring every earlier lesson with you.',
    reflection: 'Transitions can feel awkward at first, yet they often clarify what you truly want.',
    whatILearned: 'You can always return to a goal and rebuild momentum with intention.',
    nextChapterPrompt: 'That return came into focus as I restarted formal schooling in Class 6.',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Fresh notebooks and a renewed classroom routine.',
    imageAlt: 'Notebook and pen on a wooden table',
  },
  {
    id: 'ch-8',
    number: 8,
    partId: 'part-2',
    partLabel: 'PART II — GROWING UP',
    title: 'Starting Again in Class 6',
    timeframe: 'Class 6',
    hook: 'Restarting formal schooling in Class 6 marked a clear, deliberate reset in my academic journey.',
    paragraphs: [
      'Entering Class 6 to restart formal school education meant catching up, building study habits, and taking ownership of subjects day by day.',
      '[PLACEHOLDER: Add subjects, classmates, or study habits that stood out in Class 6.]',
    ],
    quote: 'A fresh start in Class 6 became the bridge to everything that followed.',
    reflection: 'Giving yourself permission to start cleanly matters more than worrying about past detours.',
    whatILearned: 'Steady daily study beats last-minute effort every single time.',
    nextChapterPrompt: 'From Class 6, the climb led straight toward the defining milestone of Class 10.',
    imageUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Focused study hours building the foundation for secondary school.',
    imageAlt: 'Writing notes at a study desk',
  },
  {
    id: 'ch-9',
    number: 9,
    partId: 'part-2',
    partLabel: 'PART II — GROWING UP',
    title: 'My 10th Standard — A Milestone',
    timeframe: 'Class 10 — First Division',
    hook: 'Completing Class 10 with First Division was my first major academic milestone.',
    paragraphs: [
      'Finishing Class 10 with First Division validated years of effort and gave me confidence that consistent hard work pays off.',
      '[PLACEHOLDER: Add board exam memory, percentage/marks if you want to share, or family reaction.]',
    ],
    quote: 'A First Division in Class 10 proved that steady effort creates real results.',
    reflection: 'Milestones matter most when they remind you of what you can achieve with focus.',
    whatILearned: 'Confidence grows naturally when you keep promises to yourself.',
    nextChapterPrompt: 'Part III begins with a big move south to Hyderabad and MANUU.',
    imageUrl: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Reaching a key academic milestone after years of steady work.',
    imageAlt: 'Person studying beside a window in natural light',
  },

  // PART III — DISCOVERING TECHNOLOGY
  {
    id: 'ch-10',
    number: 10,
    partId: 'part-3',
    partLabel: 'PART III — DISCOVERING TECHNOLOGY',
    title: 'A New City — Hyderabad',
    timeframe: 'Move to Hyderabad',
    hook: 'Arriving in Hyderabad opened a city of scale, ambition, and new possibilities.',
    paragraphs: [
      'Moving to Hyderabad meant stepping into a bustling city known for history, culture, and a vibrant technology ecosystem.',
      '[PLACEHOLDER: Add your first impressions of Hyderabad, travel memory, or living in a new city.]',
    ],
    quote: 'A new city stretches your comfort zone—and expands what you believe is possible.',
    reflection: 'Living away from home sharpens independence and self-reliance.',
    whatILearned: 'New environments force you to grow faster and observe more carefully.',
    nextChapterPrompt: 'In Hyderabad, my academic path connected with MANUU.',
    imageUrl: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Cityscapes and new horizons on the path to technical education.',
    imageAlt: 'Urban architecture and city street view',
  },
  {
    id: 'ch-11',
    number: 11,
    partId: 'part-3',
    partLabel: 'PART III — DISCOVERING TECHNOLOGY',
    title: 'My Journey at MANUU',
    timeframe: 'MANUU, Hyderabad',
    hook: 'At Maulana Azad National Urdu University (MANUU) in Hyderabad, college life took on a technical identity.',
    paragraphs: [
      'Joining MANUU in Hyderabad gave me a campus environment where technical learning, peers, and structured engineering study came together.',
      '[PLACEHOLDER: Add campus memories, labs, or moments from MANUU, Hyderabad.]',
    ],
    quote: 'Campus years are where curiosity meets real technical discipline.',
    reflection: 'Being surrounded by learners and technical labs shifts how you think about your future.',
    whatILearned: 'Show up to learn actively—not just to pass exams.',
    nextChapterPrompt: 'At MANUU, my focus centered on Diploma in Electronics & Communication.',
    imageUrl: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'University architecture framing years of technical discovery.',
    imageAlt: 'University campus building and walkway',
  },
  {
    id: 'ch-12',
    number: 12,
    partId: 'part-3',
    partLabel: 'PART III — DISCOVERING TECHNOLOGY',
    title: 'Diploma in Electronics & Communication',
    timeframe: 'Diploma ECE at MANUU',
    hook: 'Electronics and Communication introduced me to signals, circuits, and how hardware communicates.',
    paragraphs: [
      'Pursuing a Diploma in Electronics & Communication at MANUU taught me to look beneath the surface of devices and understand how signals, hardware, and logic interact.',
      '[PLACEHOLDER: Add favourite ECE subjects or lab experiences.]',
    ],
    quote: 'Understanding electronics teaches you that every digital action rests on physical principles.',
    reflection: 'Hardware fundamentals give a software mind a grounded sense of how systems run.',
    whatILearned: 'Clear fundamentals make complex systems far less mysterious.',
    nextChapterPrompt: 'Within electronics and communication, one area stood out especially strongly: computer networking.',
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Circuitry and electronic components—where hardware curiosity deepened.',
    imageAlt: 'Close-up of electronic circuit board components',
  },
  {
    id: 'ch-13',
    number: 13,
    partId: 'part-3',
    partLabel: 'PART III — DISCOVERING TECHNOLOGY',
    title: 'Discovering Computer Networking',
    timeframe: 'Diploma Years',
    hook: 'Learning how devices talk across networks revealed the invisible backbone of the connected world.',
    paragraphs: [
      'During my Diploma, I developed a strong interest in computer networking—seeing how packets, routing, IP addressing, and connections link machines together.',
      '[PLACEHOLDER: Add specific networking concepts, labs, or home-lab experiments you enjoyed.]',
    ],
    quote: 'Networking showed me how isolated machines become a single connected conversation.',
    reflection: 'Once you understand how data travels, troubleshooting becomes a logical puzzle.',
    whatILearned: 'System thinking is essential whenever multiple parts must communicate reliably.',
    nextChapterPrompt: 'Theory soon turned into hands-on builds through my first technical projects.',
    imageUrl: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Connected infrastructure and the logic of computer networks.',
    imageAlt: 'Network cables and server hardware in a lab',
  },
  {
    id: 'ch-14',
    number: 14,
    partId: 'part-3',
    partLabel: 'PART III — DISCOVERING TECHNOLOGY',
    title: 'My First Technical Projects',
    timeframe: 'Diploma Technical Projects',
    hook: 'Building my first technical projects turned abstract concepts into working prototypes.',
    paragraphs: [
      'Completing technical projects during my Diploma taught me how to plan, wire, test, and fix real issues when something did not work on the first try.',
      '[PLACEHOLDER: Add names or details of your first technical projects.]',
    ],
    quote: 'A project is finished only when it survives real testing and honest debugging.',
    reflection: 'Building something end-to-end teaches more in weeks than passive reading does in months.',
    whatILearned: 'Patience during debugging is the price of every working build.',
    nextChapterPrompt: 'Those practical technical skills led straight into my first job in IT support.',
    imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Hands-on technical prototyping and practical problem solving.',
    imageAlt: 'Engineer working on technical hardware and testing equipment',
  },
  {
    id: 'ch-15',
    number: 15,
    partId: 'part-3',
    partLabel: 'PART III — DISCOVERING TECHNOLOGY',
    title: 'My First Job — IT Support Engineer',
    timeframe: 'Six Months Experience',
    hook: 'Stepping into my first role as an IT Support Engineer for six months showed me real workplace responsibility.',
    paragraphs: [
      'Working for six months as an IT Support Engineer meant solving live technical issues, helping people under time pressure, and seeing how technology supports daily operations.',
      '[PLACEHOLDER: Add memorable support tickets, workplace lessons, or colleagues from those six months.]',
    ],
    quote: 'In IT support, calm communication is just as important as technical skill.',
    reflection: 'Helping real users taught me empathy and clear problem diagnosis.',
    whatILearned: 'Real-world operations demand reliability, calm focus, and clear documentation.',
    nextChapterPrompt: 'Part IV begins as I take a major step into B.Tech Computer Science & Engineering.',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Solving everyday technical challenges in an IT support role.',
    imageAlt: 'Technical support and workstation collaboration',
  },

  // PART IV — ENTERING THE TECH WORLD
  {
    id: 'ch-16',
    number: 16,
    partId: 'part-4',
    partLabel: 'PART IV — ENTERING THE TECH WORLD',
    title: 'A New Beginning — B.Tech CSE',
    timeframe: 'B.Tech CSE Start',
    hook: 'Entering B.Tech in Computer Science & Engineering marked a decisive pivot toward software.',
    paragraphs: [
      'Starting B.Tech CSE gave me a dedicated academic track focused on algorithms, programming, software systems, and modern computing.',
      '[PLACEHOLDER: Add college name, admission memory, or expectations when starting B.Tech CSE.]',
    ],
    quote: 'A new degree is a new lens—and B.Tech CSE put software at the center.',
    reflection: 'Choosing to commit deeply to computer science felt like aligning effort with genuine interest.',
    whatILearned: 'Bold transitions require clear focus on the skills that matter most.',
    nextChapterPrompt: 'Over three years of B.Tech study, the foundation grew layer by layer.',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Code editor and computer science study—building software foundations.',
    imageAlt: 'Laptop showing programming code on a desk',
  },
  {
    id: 'ch-17',
    number: 17,
    partId: 'part-4',
    partLabel: 'PART IV — ENTERING THE TECH WORLD',
    title: 'Three Years of Learning',
    timeframe: 'Three Years of B.Tech',
    hook: 'Three years of learning technology meant writing code, breaking builds, and learning how systems fit together.',
    paragraphs: [
      'Across three years of B.Tech learning, I explored programming, web architecture, databases, and how applications are structured from frontend to backend.',
      '[PLACEHOLDER: Add specific courses, projects, or coding breakthroughs from these three years.]',
    ],
    quote: 'Three years of steady practice turns unfamiliar syntax into fluent problem solving.',
    reflection: 'Progress in software is rarely overnight; it compounds across hundreds of hours at the keyboard.',
    whatILearned: 'Understand why a tool works, not just how to copy a snippet.',
    nextChapterPrompt: 'Classroom and self-driven learning soon met real industry work in my first internship.',
    imageUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Three years of coding, debugging, and learning modern software stacks.',
    imageAlt: 'Programming code displayed on a monitor',
  },
  {
    id: 'ch-18',
    number: 18,
    partId: 'part-4',
    partLabel: 'PART IV — ENTERING THE TECH WORLD',
    title: 'My First Internship',
    timeframe: 'Beginning of Software Development Experience',
    hook: 'My first internship was where software development stopped being theoretical and became real.',
    paragraphs: [
      'Beginning my professional software development experience through an internship introduced real codebases, deadlines, feedback, and team expectations.',
      '[PLACEHOLDER: Add company/role details or key lessons from your first internship.]',
    ],
    quote: 'An internship bridges the gap between knowing syntax and shipping real features.',
    reflection: 'Receiving code feedback early teaches humility and cleaner engineering habits.',
    whatILearned: 'Readable, maintainable code matters far more than clever tricks.',
    nextChapterPrompt: 'From internship experience, I stepped more fully into the role of a Software Developer.',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Collaborating and shipping real software during early industry experience.',
    imageAlt: 'Developers collaborating with laptops in an office',
  },
  {
    id: 'ch-19',
    number: 19,
    partId: 'part-4',
    partLabel: 'PART IV — ENTERING THE TECH WORLD',
    title: 'Becoming a Software Developer',
    timeframe: 'Software Development Craft',
    hook: 'Becoming a software developer meant thinking in terms of user flow, architecture, and reliability.',
    paragraphs: [
      'As I grew as a software developer, I focused on building responsive interfaces, clean APIs, and complete web experiences that solve practical needs.',
      '[PLACEHOLDER: Add the stack, types of applications, or engineering habits you value most.]',
    ],
    quote: 'A software developer turns abstract requirements into calm, usable reality.',
    reflection: 'Good engineering feels invisible to the user because everything simply works.',
    whatILearned: 'Clarity in architecture saves hours of debugging later.',
    nextChapterPrompt: 'Every project and role added up to a broader professional journey.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Crafting full-stack web applications and clean software interfaces.',
    imageAlt: 'Code on screen in a modern developer workspace',
  },
  {
    id: 'ch-20',
    number: 20,
    partId: 'part-4',
    partLabel: 'PART IV — ENTERING THE TECH WORLD',
    title: 'My Professional Journey',
    timeframe: 'Ongoing Career & Builds',
    hook: 'My professional journey has been shaped by adaptability—moving from hardware and networking to full-stack web engineering.',
    paragraphs: [
      'Looking across my path from Diploma ECE and networking to IT support and software development, each phase contributed a distinct perspective to how I work today.',
      '[PLACEHOLDER: Add highlights from your recent roles, client work, or flagship builds.]',
    ],
    quote: 'An unconventional path often gives you a wider lens on technology.',
    reflection: 'Every prior chapter—even ones that seemed separate—remains useful in software.',
    whatILearned: 'Keep learning, keep shipping, and stay adaptable as tools evolve.',
    nextChapterPrompt: 'Part V explores what lies beyond code: challenges, ambitions, ideas, and the future.',
    imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Modern workspace energy and ongoing professional growth.',
    imageAlt: 'Minimalist modern office interior with natural light',
  },

  // PART V — BEYOND THE CODE
  {
    id: 'ch-21',
    number: 21,
    partId: 'part-5',
    partLabel: 'PART V — BEYOND THE CODE',
    title: 'Challenges, Failures & Lessons',
    timeframe: 'Reflections on Resilience',
    hook: 'Not every plan goes smoothly—and the hardest moments often teach the clearest lessons.',
    paragraphs: [
      'Along the way, setbacks, difficult transitions, and moments of uncertainty tested my patience far more than easy wins ever could.',
      '[PLACEHOLDER: Add personal reflections on challenges or setbacks you overcame.]',
    ],
    quote: 'Setbacks do not erase your progress; they reveal what still needs strengthening.',
    reflection: 'Honesty about struggle keeps ambition grounded in reality.',
    whatILearned: 'Resilience is built by taking the next small step even when progress feels slow.',
    nextChapterPrompt: 'Through those lessons, my dreams and ambitions became clearer.',
    imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Steep terrain and clear skies—lessons in persistence and perspective.',
    imageAlt: 'Mountain ridge under dramatic sky',
  },
  {
    id: 'ch-22',
    number: 22,
    partId: 'part-5',
    partLabel: 'PART V — BEYOND THE CODE',
    title: 'My Dreams & Ambitions',
    timeframe: 'Looking Forward',
    hook: 'My ambitions are rooted in building meaningful work, growing continuously, and standing on my own merit.',
    paragraphs: [
      'I want to build products and digital experiences people genuinely value, while keeping my standards high and my learning continuous.',
      '[PLACEHOLDER: Add your personal and career ambitions in your own words.]',
    ],
    quote: 'Ambition means aiming high while staying honest about the daily work required.',
    reflection: 'Clear goals give direction, while openness keeps you ready for unexpected opportunities.',
    whatILearned: 'Big dreams need patient, unglamorous execution.',
    nextChapterPrompt: 'One way those ambitions take shape is through entrepreneurship and business ideas.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Open horizon symbolizing future goals and possibilities.',
    imageAlt: 'Calm ocean horizon at dusk',
  },
  {
    id: 'ch-23',
    number: 23,
    partId: 'part-5',
    partLabel: 'PART V — BEYOND THE CODE',
    title: 'Entrepreneurship & Business Ideas',
    timeframe: 'Building & Exploring Ideas',
    hook: 'Beyond writing code for existing systems, I am drawn to spotting gaps and building useful ventures.',
    paragraphs: [
      'Combining software engineering with practical problem-solving opens doors to creating web platforms, tools, and services tailored to real people and local businesses.',
      '[PLACEHOLDER: Add specific business or product ideas you want to explore.]',
    ],
    quote: 'Every useful product starts by noticing a real problem someone wishes was solved.',
    reflection: 'Entrepreneurship rewards clarity, speed of learning, and listening to users.',
    whatILearned: 'Start simple, ship something real, and refine from actual feedback.',
    nextChapterPrompt: 'Behind every project and venture is a deeper question: who do I want to become?',
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'Planning, sketching ideas, and turning concepts into ventures.',
    imageAlt: 'Team planning and reviewing notes around a table',
  },
  {
    id: 'ch-24',
    number: 24,
    partId: 'part-5',
    partLabel: 'PART V — BEYOND THE CODE',
    title: 'The Person I Want to Become',
    timeframe: 'Character & Values',
    hook: 'More than any title, I care about the character I bring into every room and every project.',
    paragraphs: [
      'I want to be someone known for integrity, calm focus, helpfulness, and quiet consistency—someone who grows without losing humility.',
      '[PLACEHOLDER: Add the personal values and traits that define the person you want to be.]',
    ],
    quote: 'Skills open doors, but character decides how you stay in the room.',
    reflection: 'Success feels hollow if it costs your principles or the people who care about you.',
    whatILearned: 'Who you are becoming matters just as much as what you build.',
    nextChapterPrompt: 'And so, this autobiography reaches its final open page...',
    imageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80',
    imageCaption: 'A quiet desk and an open notebook—shaping character one day at a time.',
    imageAlt: 'Notebook and coffee on a wooden desk',
  },
  {
    id: 'ch-25',
    number: 25,
    partId: 'part-5',
    partLabel: 'PART V — BEYOND THE CODE',
    title: 'The Story Continues...',
    timeframe: 'To Be Continued',
    hook: 'Chapter 25 is not an ending—it is an open margin waiting for the next years of life.',
    paragraphs: [
      'From Harsingpur in Darbhanga, Bihar, through madarsa and school years, Punjab, Class 10, MANUU in Hyderabad, Diploma ECE, networking, IT support, B.Tech CSE, and software development—every chapter has brought me here.',
      'The pages ahead are still unwritten, and that is what makes the journey exciting.',
    ],
    quote: 'The best chapters are often the ones you are still learning how to write.',
    reflection: 'Looking back helps me appreciate how far I have come; looking forward keeps me moving.',
    whatILearned: 'My story is still in progress—and every day is a chance to write a better line.',
    nextChapterPrompt: 'To Be Continued...',
    imageUrl: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85',
    imageCaption: 'The horizon remains open—the story continues.',
    imageAlt: 'Road stretching toward a warm horizon',
  },
];