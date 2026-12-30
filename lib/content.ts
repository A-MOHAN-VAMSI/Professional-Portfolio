// All site content lives here. Edit this file to update the whole website.

export type Project = {
  title: string;
  category: string;
  summary: string;
  tags: string[];
  link: string;
  /** CSS background for the project visual panel. */
  art: string;
};

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  detail: string;
};

export type Certification = {
  name: string;
  issuer: string;
  year: string;
};

export const site = {
  name: "Mohan Vamsi",
  role: "AI & Full-Stack Developer",
  email: "vamsiinternship078@gmail.com",
  github: "https://github.com/A-MOHAN-VAMSI",
  linkedin: "https://www.linkedin.com/in/akula-mohan-vamsi-445a6936a/",
  resume: "/resume.pdf",
  avatar: "/profile-2.png",
  availability: "Open to internships & full-time roles",

  hero: {
    kicker: "AI engineer & full-stack developer",
    titleTop: "Intelligent systems,",
    titleAccent: "built with craft.",
    intro:
      "I'm Mohan Vamsi. I study AI and Machine Learning at KL University. I build AI-powered products, automation tools and full-stack web apps — from the model to the interface.",
  },

  about: {
    headline: "Engineer by training,",
    headlineAccent: "builder by instinct.",
    intro:
      "AI & ML student and full-stack developer. I turn ideas into practical systems that are simple to use and solve real problems.",
    journey: [
      "My journey into technology started with a curiosity about how software powers the modern world. That curiosity grew into a focus on full-stack development, artificial intelligence and automation.",
      "I am in my B.Tech in Computer Science Engineering at KL University, with a specialization in Artificial Intelligence & Machine Learning. I hold a CGPA of 9.1.",
      "I have done two internships: Google Cloud Generative AI with AICTE–EduSkills, and Full-Stack Web Development with WeIntern Pvt Ltd.",
      "I keep learning new tools and I enjoy turning ideas into working products — from vision systems and trading tools to web platforms.",
    ],
  },

  stats: [
    { value: 7, suffix: "+", label: "Projects shipped" },
    { value: 2, suffix: "", label: "Internships" },
    { value: 9.1, suffix: "", label: "CGPA at KL University" },
    { value: 100, suffix: "%", label: "Passion" },
  ],

  marquee: [
    "Python",
    "GenAI",
    "Machine Learning",
    "Next.js",
    "React",
    "Node.js",
    "MySQL",
    "Tailwind CSS",
    "OpenCV",
    "MediaPipe",
    "Streamlit",
    "Automation",
  ],

  disciplines: [
    {
      index: "01",
      title: "AI & Machine Learning",
      description:
        "Building language-model tools, computer vision systems and ML analysis apps — from prompts and models to usable products.",
    },
    {
      index: "02",
      title: "Full-Stack Development",
      description:
        "Shipping responsive web apps with React, Node.js and MySQL, and modern front ends with Next.js and Tailwind CSS.",
    },
    {
      index: "03",
      title: "Automation & Smart Systems",
      description:
        "Designing voice, vision and hardware systems that remove repetitive work and improve how people use technology.",
    },
  ],

  experience: [
    {
      period: "Internship",
      title: "Google Cloud Generative AI Intern",
      org: "AICTE–EduSkills",
      detail:
        "Worked with Google Cloud generative AI tools and learned to build with large language models.",
    },
    {
      period: "Internship",
      title: "Full-Stack Web Developer Intern",
      org: "WeIntern Pvt Ltd",
      detail:
        "Built and maintained full-stack web features across the front end and back end.",
    },
  ] as TimelineItem[],

  education: [
    {
      period: "B.Tech",
      title: "Computer Science Engineering — AI & Machine Learning",
      org: "KL University",
      detail: "CGPA: 9.1. Focus on artificial intelligence, machine learning and software engineering.",
    },
  ] as TimelineItem[],

  // Placeholder names. Replace with your real certificate names, issuers and years.
  certifications: [
    {
      name: "Google Cloud Generative AI (placeholder)",
      issuer: "AICTE–EduSkills",
      year: "Year",
    },
    {
      name: "Full-Stack Web Development (placeholder)",
      issuer: "WeIntern Pvt Ltd",
      year: "Year",
    },
    {
      name: "Machine Learning course (placeholder)",
      issuer: "Issuer name",
      year: "Year",
    },
    {
      name: "Python programming course (placeholder)",
      issuer: "Issuer name",
      year: "Year",
    },
    {
      name: "Next.js / React course (placeholder)",
      issuer: "Issuer name",
      year: "Year",
    },
  ] as Certification[],

  stack: [
    {
      label: "AI & Machine Learning",
      items: ["Python", "Machine Learning", "Generative AI", "OpenCV", "MediaPipe", "Streamlit"],
    },
    {
      label: "Web & Data",
      items: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Node.js", "MySQL"],
    },
  ],

  projects: [
    {
      title: "AI Desktop Assistant",
      category: "Voice AI · Automation",
      summary:
        "A voice-first intelligent assistant. It understands spoken commands and runs everyday desktop tasks automatically.",
      tags: ["Python", "AI", "Automation"],
      link: "https://github.com/A-MOHAN-VAMSI",
      art: "radial-gradient(120% 120% at 20% 15%, #2c3a14 0%, #0d0f11 58%)",
    },
    {
      title: "Gesture Recognition System",
      category: "Computer Vision",
      summary:
        "A computer vision system that reads hand gestures in real time and turns them into device controls without touch.",
      tags: ["Python", "OpenCV", "MediaPipe"],
      link: "https://github.com/A-MOHAN-VAMSI",
      art: "radial-gradient(120% 120% at 20% 15%, #14283a 0%, #0d0f11 58%)",
    },
    {
      title: "StudyBuddy",
      category: "Full-Stack · EdTech",
      summary:
        "A student and admin management platform. Students track their work while admins manage users and data in one place.",
      tags: ["React", "Node.js", "MySQL"],
      link: "https://github.com/A-MOHAN-VAMSI",
      art: "radial-gradient(120% 120% at 20% 15%, #35261a 0%, #0d0f11 58%)",
    },
    {
      title: "Epsilon Real Time Collaboration Platform",
      category: "Full-Stack · Real Time",
      summary:
        "A real time collaboration platform. Teams work together in shared workspaces and see changes as they happen.",
      tags: ["Full-Stack", "Real Time", "Web"],
      link: "https://epsilon-5nuq.onrender.com/",
      art: "radial-gradient(120% 120% at 20% 15%, #26203a 0%, #0d0f11 58%)",
    },
    {
      title: "Peer Review Platform",
      category: "Full-Stack · Collaboration",
      summary:
        "A platform where students review each other's work. It organizes submissions, peer feedback and evaluation results.",
      tags: ["React", "Node.js", "MySQL"],
      link: "https://github.com/A-MOHAN-VAMSI",
      art: "radial-gradient(120% 120% at 20% 15%, #26203a 0%, #0d0f11 58%)",
    },
    {
      title: "EpsilonTrader",
      category: "AI · Finance",
      summary:
        "An AI-powered trading analysis system. It uses machine learning to study market data and present clear trading insights in a Streamlit app.",
      tags: ["Python", "Machine Learning", "Streamlit"],
      link: "https://github.com/A-MOHAN-VAMSI",
      art: "radial-gradient(120% 120% at 20% 15%, #12342c 0%, #0d0f11 58%)",
    },
    {
      title: "Chatty Dustbin",
      category: "Smart Hardware · AI",
      summary:
        "A smart dustbin that talks. It combines sensors and AI logic to make waste disposal interactive and easy.",
      tags: ["Hardware", "AI", "Sensors"],
      link: "https://github.com/A-MOHAN-VAMSI",
      art: "radial-gradient(120% 120% at 20% 15%, #3a1f28 0%, #0d0f11 58%)",
    },
  ],

  cta: {
    eyebrow: "Have something in mind?",
    title: "Let's build something",
    titleAccent: "worth shipping.",
    text: "Have a project idea, an internship opportunity, or just want to connect? My inbox is open.",
  },
} as const;
