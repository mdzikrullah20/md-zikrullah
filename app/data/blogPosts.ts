import { Code2, BrainCircuit, Server, Database, Globe, Sparkles } from "lucide-react";

type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  icon: React.ElementType;
  featured?: boolean;
  tags: string[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'Building Modern Web Applications with Next.js',
    excerpt:
      'A practical guide to structuring scalable Next.js applications with reusable components, server-side rendering, API routes, and modern UI patterns.',
    category: 'Next.js',
    date: 'Coming Soon',
    readTime: '8 min read',
    icon: Globe,
    featured: true,
    tags: ['Next.js', 'React', 'TypeScript'],
  },
  {
    id: 2,
    title: 'Understanding React Server Components',
    excerpt:
      'Learn how Server Components work, when to use Client Components, and how modern React applications can use different rendering strategies.',
    category: 'React',
    date: 'Coming Soon',
    readTime: '7 min read',
    icon: Code2,
    tags: ['React', 'RSC', 'Next.js'],
  },
  {
    id: 3,
    title: 'Building AI Features into Web Applications',
    excerpt:
      'Explore the architecture behind integrating AI capabilities into web applications using APIs, structured responses, prompts, and backend services.',
    category: 'AI',
    date: 'Coming Soon',
    readTime: '10 min read',
    icon: BrainCircuit,
    tags: ['AI', 'Python', 'APIs'],
  },
  {
    id: 4,
    title: 'REST APIs: From Development to Production',
    excerpt:
      'Understand the core concepts behind REST APIs and how to design maintainable endpoints for modern full-stack applications.',
    category: 'Backend',
    date: 'Coming Soon',
    readTime: '9 min read',
    icon: Server,
    tags: ['Node.js', 'REST API', 'Backend'],
  },
  {
    id: 5,
    title: 'MySQL Database Design for Full-Stack Applications',
    excerpt:
      'Learn practical database design concepts including relationships, normalization, indexes, queries, and application integration.',
    category: 'Database',
    date: 'Coming Soon',
    readTime: '8 min read',
    icon: Database,
    tags: ['MySQL', 'Database', 'SQL'],
  },
  {
    id: 6,
    title: 'Improving Web Performance in Next.js',
    excerpt:
      'A practical look at image optimization, code splitting, caching, rendering strategies, and techniques for faster websites.',
    category: 'Performance',
    date: 'Coming Soon',
    readTime: '11 min read',
    icon: Sparkles,
    tags: ['Performance', 'Next.js', 'Web'],
  },
];
