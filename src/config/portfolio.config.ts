export interface ProjectConfig {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  category: 'AI' | 'ML' | 'Web' | 'Research';
  isFeatured?: boolean;
  isPinned?: boolean;
}

export interface CertificateConfig {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  imageUrl?: string;
  skillsTaught: string[];
}

export interface ExperienceConfig {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string[];
}

export interface SkillCategory {
  title: string;
  skills: string[];
  icon: string; // Lucide icon name
}

export interface PortfolioConfig {
  personalInfo: {
    name: string;
    firstName: string;
    lastName: string;
    title: string;
    location: string;
    email: string;
    phone: string;
    whatsapp: string;
    github: string;
    linkedin: string;
    resumeUrl: string;
  };
  about: {
    bio: string;
    passions: string[];
    stats: {
      label: string;
      value: string;
      description?: string;
    }[];
    education: {
      degree: string;
      school: string;
      location: string;
      duration: string;
      grade?: string;
      details?: string[];
    }[];
  };
  skills: SkillCategory[];
  experience: ExperienceConfig[];
  certificates: CertificateConfig[];
  projectsOverride: ProjectConfig[];
}

export const portfolioConfig: PortfolioConfig = {
  personalInfo: {
    name: "ANAS A",
    firstName: "ANAS",
    lastName: "A",
    title: "AI & Data Science Engineer / GenAI Specialist",
    location: "Kallakurichi, Tamil Nadu, India",
    email: "anasimbran@gmail.com",
    phone: "+919043795926",
    whatsapp: "+919043795926",
    github: "https://github.com/Anas4672",
    linkedin: "https://www.linkedin.com/in/anas-a-184495297/",
    resumeUrl: "/resume.pdf",
  },
  about: {
    bio: "Innovative AI & Data Science undergraduate at JKK Munirajah College of Technology with internship experience in Machine Learning and Generative AI. I am passionate about crafting intelligent solutions, automation, and designing seamless user experiences.",
    passions: [
      "Artificial Intelligence",
      "LLMs",
      "RAG",
      "Automation",
      "Full Stack AI",
      "UI/UX",
      "Social Entrepreneurship",
      "Software Engineering",
      "Business Analysis",
      "Prompt Engineering",
      "Computer Vision",
      "NLP"
    ],
    stats: [
      { label: "LinkedIn Connections", value: "1000+", description: "Active network of industry professionals" },
      { label: "Hackathons Participated", value: "3+", description: "Building prototypes under tight deadlines" },
      { label: "Internships Completed", value: "2", description: "Hands-on experience in ML & GenAI" },
      { label: "IIC Member", value: "Active", description: "Institution's Innovation Council member" }
    ],
    education: [
      {
        degree: "B.Tech in Artificial Intelligence & Data Science",
        school: "JKK Munirajah College of Technology",
        location: "Tamil Nadu, India",
        duration: "2022 - 2026",
        details: [
          "Active member of the Institution's Innovation Council (IIC)",
          "Focused coursework on Machine Learning, Neural Networks, NLP, and Big Data Analytics",
          "Participated in multiple national bootcamps and coding challenges"
        ]
      }
    ]
  },
  skills: [
    {
      title: "Languages",
      skills: ["Python", "JavaScript", "SQL", "HTML", "CSS"],
      icon: "Code2"
    },
    {
      title: "Frameworks & Libraries",
      skills: ["React", "Next.js", "TensorFlow", "PyTorch", "Scikit Learn", "Ollama"],
      icon: "Cpu"
    },
    {
      title: "Artificial Intelligence",
      skills: ["Generative AI", "LLMs", "RAG", "Prompt Engineering", "Computer Vision", "NLP"],
      icon: "Sparkles"
    },
    {
      title: "Data & Systems",
      skills: ["PostgreSQL", "MySQL", "Pandas", "NumPy"],
      icon: "Database"
    },
    {
      title: "Design",
      skills: ["Figma", "UI Design", "UX Design", "Poster Design"],
      icon: "Palette"
    }
  ],
  experience: [
    {
      id: "exp-1",
      role: "Generative AI Engineer",
      company: "CISPRO Internship",
      location: "India (Remote)",
      duration: "Jun 2025 – Jul 2025",
      description: [
        "Architected custom RAG (Retrieval-Augmented Generation) solutions using LLMs for enterprise clients.",
        "Engineered robust prompt structures and pipeline automation workflows.",
        "Optimized inference time and evaluated safety parameters of deployed AI agents."
      ]
    },
    {
      id: "exp-2",
      role: "Machine Learning Engineer",
      company: "Tech World Networking Internship",
      location: "India (Remote)",
      duration: "Jan 2025 – Feb 2025",
      description: [
        "Developed and trained predictive machine learning models using Scikit-Learn and TensorFlow.",
        "Processed large-scale datasets, performing feature engineering and visual analysis.",
        "Integrated model endpoints into web interfaces for proof-of-concept demonstrations."
      ]
    }
  ],
  certificates: [
    {
      id: "cert-claude-action",
      title: "Claude Code in Action",
      issuer: "Anthropic",
      issueDate: "24th Mar 2026",
      credentialId: "ck8q9ihpbrck",
      credentialUrl: "https://verify.skilljar.com/c/ck8q9ihpbrck",
      imageUrl: "/certificates/cert-claude-action.png",
      skillsTaught: ["Claude AI", "Agentic Coding", "LLM Workflows", "Anthropic"]
    },
    {
      id: "cert-wadhwani-ignite",
      title: "Ignite Bootcamp - Venture Idea Development",
      issuer: "Wadhwani Foundation",
      issueDate: "15th Mar 2026",
      credentialId: "WADHWANI-IGNITE-2026",
      imageUrl: "/certificates/cert-wadhwani-ignite.png",
      skillsTaught: ["Ideation", "Prototyping", "Business Modeling", "Financial Planning"]
    },
    {
      id: "cert-excel-inspire",
      title: "INSPIRE-24 Paper Presentation",
      issuer: "Excel Engineering College (Autonomous)",
      issueDate: "06th Apr 2024",
      credentialId: "INSPIRE24-PAPER-PRES",
      imageUrl: "/certificates/cert-excel-inspire.jpg",
      skillsTaught: ["Paper Presentation", "AI & DS Research", "National Confluence"]
    },
    {
      id: "cert-technovanza-quiz",
      title: "Technovanza 2K24 - Technical Quiz (II Prize)",
      issuer: "Shree Venkateshwara Hi-Tech Engineering College",
      issueDate: "22nd Mar 2024",
      credentialId: "TECHNOVANZA-QUIZ-2PRIZE",
      imageUrl: "/certificates/cert-technovanza-quiz.jpg",
      skillsTaught: ["Technical Quiz", "Competitive Coding", "AI & Computer Science"]
    },
    {
      id: "cert-technovanza-photo",
      title: "Technovanza 2K24 - Mobile Photography (I Prize)",
      issuer: "Shree Venkateshwara Hi-Tech Engineering College",
      issueDate: "22nd Mar 2024",
      credentialId: "TECHNOVANZA-PHOTO-1PRIZE",
      imageUrl: "/certificates/cert-technovanza-photo.jpg",
      skillsTaught: ["Mobile Photography", "Visual Composition", "Creative Design"]
    },
    {
      id: "cert-iic-2025",
      title: "IIC Regional Meet 2025",
      issuer: "MoE's Innovation Cell / AICTE",
      issueDate: "25th Nov 2025",
      credentialId: "IIC-REGIONAL-2025",
      imageUrl: "/certificates/cert-iic-2025.png",
      skillsTaught: ["Innovation", "Regional Meet", "AICTE", "PSG Tech"]
    },
    {
      id: "cert-police-hackathon",
      title: "Thoothukudi District Police Hackathon 2025",
      issuer: "Thoothukudi District Police",
      issueDate: "12th Apr 2025",
      credentialId: "POLICE-HACKATHON-2025",
      imageUrl: "/certificates/cert-police-hackathon.jpg",
      skillsTaught: ["Hackathon Prototype", "Problem Solving", "AI Solution"]
    },
    {
      id: "cert-iste-ramanujan",
      title: "Srinivasa Ramanujan Mathematical Competitions 2025-26",
      issuer: "Indian Society for Technical Education (ISTE)",
      issueDate: "25th Jan 2026",
      credentialId: "ISTE-MATH-2026",
      imageUrl: "/certificates/cert-iste-ramanujan.jpg",
      skillsTaught: ["Mathematics", "Problem Solving", "National Level"]
    },
    {
      id: "cert-cispro-internship",
      title: "Generative AI Internship Certificate",
      issuer: "CISPRO Training & Placement",
      issueDate: "18th Jul 2025",
      credentialId: "CISPRO-GENAI-2025",
      imageUrl: "/certificates/cert-cispro-internship.jpg",
      skillsTaught: ["Generative AI", "Streamlit", "Image Generator", "Text Generator"]
    },
    {
      id: "cert-cmti-design",
      title: "Design & Innovation Clinic 2025",
      issuer: "CMTI / Ministry of Heavy Industries",
      issueDate: "07th Apr 2025",
      credentialId: "CMTI-DESIGN-2025",
      imageUrl: "/certificates/cert-cmti-design.jpg",
      skillsTaught: ["Design & Innovation", "Project Presentation", "CMTI Campus"]
    }
  ],
  projectsOverride: [
    {
      id: "proj-rajfabrics",
      title: "RajPrasanthFabrics - E-Commerce Web Platform",
      description: "Modern e-commerce and business web application featuring seamless catalog management, interactive product showcases, and responsive UI design.",
      techStack: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Node.js"],
      githubUrl: "https://github.com/Anas4672/rajfabrics",
      liveDemoUrl: "https://rajprasanthfabrics.vercel.app",
      category: "Web",
      isFeatured: true,
      isPinned: true
    },
    {
      id: "proj-dhiva",
      title: "Dhiva - Machine Learning & Web Platform",
      description: "Intelligent machine learning web application featuring predictive analytics, real-time data processing pipelines, and interactive dashboards.",
      techStack: ["Python", "Scikit-Learn", "TensorFlow", "FastAPI", "React"],
      githubUrl: "https://github.com/Anas4672/dhiva",
      liveDemoUrl: "https://dhiva-one.vercel.app",
      category: "ML",
      isFeatured: true,
      isPinned: true
    },
    {
      id: "proj-anas-portfolio",
      title: "Anas A - High-Performance AI Portfolio",
      description: "Ultra-responsive, high-performance developer portfolio built with Next.js 16 App Router, TypeScript, 3D tilt card physics, and custom interactive components.",
      techStack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Framer Motion", "Lucide React"],
      githubUrl: "https://github.com/Anas4672/anas",
      liveDemoUrl: "http://localhost:3000",
      category: "Web",
      isFeatured: true,
      isPinned: true
    }
  ]
};
