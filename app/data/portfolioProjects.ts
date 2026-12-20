export interface Project {
  id: number;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
  date: string;
  features: string[];
}

export const projects: Project[] = [
  {
    id: 3,
    title: "Quarter Services",
    description: "A responsive service-based web application built with modern frontend technologies.",
    fullDescription: "Quarter Services is a component-based web application developed using React.js, focusing on clean UI/UX, responsiveness, and performance. The project follows mobile-first design principles and ensures cross-browser compatibility with reusable components.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    technologies: ["React", "TypeScript", "Material-UI", "Stripe"],
    liveLink: "https://quarter-services.vercel.app/",
    githubLink: "https://github.com/mdzikrullah20/Quarter-Services-Page",
    date: "July 2024",
    features: [
      "Component-based architecture",
      "Fully responsive UI",
      "Mobile-first design",
      "Cross-browser compatibility",
      "Stripe payment integration",
      "Optimized performance",
      "Clean and user-friendly interface"
    ]
  },
  {
    id: 4,
    title: "OneSpot.tv",
    description: "A video streaming platform with interactive features, personalized content, and real-time updates.",
    fullDescription: "OneSpot.tv is a modern video streaming platform that allows users to watch, share, and interact with video content seamlessly. It features a responsive interface, personalized recommendations, real-time notifications, and smooth video playback. Built for scalability and interactivity, OneSpot.tv leverages Next.js for the frontend, Node.js for the backend, Socket.io for real-time communication, and PostgreSQL for database management. Users can create accounts, manage playlists, and explore curated content, all while enjoying a fast and engaging streaming experience.",
    image: "https://images.unsplash.com/photo-1752650735506-befbb7049252?q=80&w=1631&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    technologies: ["Next.js", "TypeScript", "Socket.io", "PostgreSQL", "Tailwind CSS", "Node.js"],
    liveLink: "https://spectrum-beta.vercel.app/",
    githubLink: "https://github.com/mdzikrullah20/onespot.tv",
    date: "January 2026",
    features: [
      "User authentication and account management",
      "Video streaming with smooth playback",
      "Interactive playlists and favorites",
      "Real-time notifications and updates",
      "Responsive design for all devices",
      "Personalized content recommendations"
    ]
  },
  {
   id: 1,
    title: "Zikks",
    description: "⚡ [In Development] A modern full-stack web application designed for seamless communication and user interaction.",
    fullDescription: "Zikks is a feature-rich web platform built to streamline client inquiries and personal portfolio management. It offers a fast, accessible contact interface, responsive layouts across all device types, and efficient data handling powered by Next.js and modern API routes.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWdlbmN5fGVufDB8fDB8fHww",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    liveLink: "https://zikks.vercel.app/",
    githubLink: "https://github.com/mdzikrullah20/md-zikrullah",
    date: "February 2026",
    features: [
      "Interactive and fast-loading contact interface",
      "Full-stack Next.js architecture",
      "Responsive, mobile-first design",
      "Integrated form submission handling",
      "Optimized SEO and accessibility standards"
    ]
  },
  {
    id: 6,
    title: "LaboZiks",
    description: "LaboZiks is a modern laboratory services platform built to showcase lab facilities, research work, and scientific services.",
    fullDescription: "LaboZiks is a professional laboratory website developed using Next.js and Tailwind CSS. The platform presents laboratory services, research projects, equipment details, and contact inquiries, providing a digital presence for scientific and medical labs.",
    image: "https://images.unsplash.com/photo-1631556759511-6ce895fbf0ad?q=80&w=1474&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    technologies: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
    liveLink: "https://labozikks.vercel.app/",
    githubLink: "https://github.com/mdzikrullah20/labozikks",
    date: "January 2026",
    features: [
      "Modern and responsive UI",
      "Service listing for laboratory tests",
      "Research and project showcase",
      "Contact form for inquiries",
      "Fast performance with Next.js",
      "Clean and minimal design using Tailwind CSS"
    ]
  }
];
