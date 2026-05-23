type TextPart =
    | { type: "text"; value: string }
    | { type: "link"; label: string; url: string };

type ExperienceDescription = string | TextPart[];

interface Project {
    name: string;
    description: string;
    languages: string[];
    repositoryUrl: string;
    liveDemoUrl?: string;
    skills?: string[];
    featured?: boolean;
}

interface Skill {
    name: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
    category: string;
}

interface Experience {
    category: 'Research' | 'Engineering';
    title: string;
    company: string;
    duration: string;
    location: string;
    description: ExperienceDescription[];
    technologies: string[];
}

interface Education {
    degree: string;
    institution: string;
    year: string;
    grade?: string;
}

interface Contact {
    type: string;
    value: string;
    url?: string;
    icon?: string;
}

interface Publication {
    status: string;
    authors: string;
    title: string;
    venue?: string;
    presentation?: string;
}

interface Conference {
    year: string;
    authors: string;
    title: string;
    venue: string;
    note?: string;
}

type BioPart =
    | TextPart
    | { type: "image"; src: string; alt: string; url?: string };

const personalInfo = {
    name: "Liang Lee",
    title: "PhD student",
    bio: [
        { type: "text", value: "Hi! I'm a PhD student at " },
        { type: "link", label: "TU Darmstadt", url: "https://www.tu-darmstadt.de/" },
        { type: "text", value: ", where I'm supervised by " },
        { type: "link", label: "Charley Wu", url: "https://hmc-lab.com/people/charley_wu/index.md" },
        { type: "text", value: " in the " },
        { type: "link", label: "Human and Machine Cognition Lab.", url: "https://hmc-lab.com/" },
        { type: "image", src: "https://avatars.githubusercontent.com/u/52850586?v=4", alt: "Profile avatar", url: "https://github.com/liangleeTW" },
    ] satisfies BioPart[],
    // location: "Darmstadt, Germany",
    // email: "liang.lee@tu-darmstadt.de",
    // avatar: "/avatar.jpg"
};

const skills: Skill[] = [
    { name: "JavaScript", level: "Expert", category: "Programming Languages" },
    { name: "TypeScript", level: "Advanced", category: "Programming Languages" },
    { name: "Python", level: "Advanced", category: "Programming Languages" },
    { name: "React", level: "Expert", category: "Frontend" },
    { name: "Next.js", level: "Advanced", category: "Frontend" },
    { name: "Node.js", level: "Advanced", category: "Backend" },
    { name: "Express.js", level: "Advanced", category: "Backend" },
    { name: "MongoDB", level: "Intermediate", category: "Database" },
    { name: "PostgreSQL", level: "Intermediate", category: "Database" },
    { name: "Git", level: "Advanced", category: "Tools" },
    { name: "Docker", level: "Intermediate", category: "DevOps" },
    { name: "AWS", level: "Intermediate", category: "Cloud" }
];

const projects: Project[] = [
    {
        name: "project 1",
        description: "description",
        languages: ["python", "React", "Tailwind CSS"],
        repositoryUrl: "https://github.com/",
        liveDemoUrl: "https://liangleeTW.github.io/",
        skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
        featured: true
    },
    {
        name: "project 2",
        description: "description",
        languages: ["python", "React", "Tailwind CSS"],
        repositoryUrl: "https://github.com/",
        liveDemoUrl: "https://liangleeTW.github.io/",
        skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
        featured: true
    },
    {
        name: "project 3",
        description: "description",
        languages: ["python", "React", "Tailwind CSS"],
        repositoryUrl: "https://github.com/",
        liveDemoUrl: "https://liangleeTW.github.io/",
        skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
        featured: false
    }
];

const experiences: Experience[] = [
    {
        category: "Research",
        title: "PhD Researcher",
        company: "Human and Machine Cognition Lab, TU Darmstadt; hessian.AI",
        duration: "2026 - Present",
        location: "Darmstadt, Germany",
        description: [
            "Study how individuals combine partial information and complementary knowledge in dyadic interaction."
        ],
        technologies: ["Dyadic collaboration", "Probabilistic modeling", "Behavioral experiments", "Computational cognition"]
    },
    {
        category: "Research",
        title: "Predoctoral Research Training",
        company: "Institute of Neuroscience, National Yang Ming Chiao Tung University",
        duration: "2024 - 2026",
        location: "Taipei, Taiwan",
        description: [
            "Conducted research on sensorimotor adaptation, designing behavioral experiments and analyzing how sensory context reshapes proprioceptive uncertainty and subsequent error-based learning.",
            "Contributed to a peer-reviewed CogSci 2026 paper accepted for oral presentation, using hierarchical Bayesian state-space models, MCMC estimation, and simulation-based validation to investigate adaptation under uncertainty."
        ],
        technologies: ["Sensorimotor adaptation", "Hierarchical Bayesian models", "MCMC", "State-space models"]
    },
    {
        category: "Engineering",
        title: "AI Researcher",
        company: "Digital Transformation Project -- AI-Driven Teaching and Learning Group, NYCU",
        duration: "2024 - 2026",
        location: "Hsinchu, Taiwan",
        description: [
            "Fine-tuned large language models for AI tutor applications.",
            "Implemented personalized feedback mechanisms based on learner inputs.",
            "Designed and integrated adaptive testing modules for tailored assessments.",
            "Developed avatar-based teaching systems with interactive visual interfaces."
        ],
        technologies: ["LLMs", "AI tutoring", "Adaptive testing", "Learning analytics"]
    },
    {
        category: "Engineering",
        title: "Software Engineer",
        company: "Higher Education Resources for Openness, NYCU",
        duration: "2022 - 2024",
        location: "Hsinchu, Taiwan",
        description: [
            "Developed LLM-based AI tutor and assessment tools.",
            "Analyzed large-scale learning data for behavior outcomes and decision-making.",
            "Investigated learning effectiveness in MOOCs.",
            [
                { type: "text", value: "Contributed to " },
                { type: "link", label: "ewant", url: "https://www.ewant.org/" },
                { type: "text", value: ", a MOOC platform serving 660,000 users and hosting over 5,000 courses from more than 100 universities." }
            ]
        ],
        technologies: ["MOOCs", "Assessment tools", "Learning data", "Prompt engineering"]
    }
];

const publications: Publication[] = [
    {
        status: "In press",
        authors: "Liang Lee*, Valerii Chirkov*, Shen Tian, Charley M. Wu, Alexandra Witt (*equal contribution)",
        title: "Trust Issues: Social Learning Under Misaligned Goals",
        venue: "Proceedings of the 48th Annual Meeting of the Cognitive Science Society (CogSci 2026)",
        presentation: "accepted as a poster"
    },
    {
        status: "In press",
        authors: "Yi-Zhen Xu, Liang Lee, Shang-Hua N. Lin, Yi-Cheng Lin, Ching-Po Lin, Li-Hung Chang",
        title: "Prior Sensory Tuning Orients Error Processing During Sensorimotor Adaptation",
        venue: "Proceedings of the 48th Annual Meeting of the Cognitive Science Society (CogSci 2026)",
        presentation: "accepted as a talk"
    },
    {
        status: "Under review",
        authors: "Liang Lee, Meng-Jun Cheng, Por-Chi Kao, Ping-Tzyy Jung, Hsiao-Ching She",
        title: "Enhancing students' computer-based science assessment performance with deep learning models trained on eye-tracking data"
    }
];

const conferences: Conference[] = [
    {
        year: "2026",
        authors: "Liang Lee*, Valerii Chirkov*, Shen Tian, Charley M. Wu, Alexandra Witt (*equal contribution)",
        title: "Trust Issues: Social Learning Under Misaligned Goals",
        venue: "Proceedings of the 48th Annual Meeting of the Cognitive Science Society (CogSci 2026)",
        note: "accepted as a poster"
    },
    {
        year: "2026",
        authors: "Yi-Zhen Xu, Liang Lee, Shang-Hua N. Lin, Yi-Cheng Lin, Ching-Po Lin, Li-Hung Chang",
        title: "Prior Sensory Tuning Orients Error Processing During Sensorimotor Adaptation",
        venue: "Proceedings of the 48th Annual Meeting of the Cognitive Science Society (CogSci 2026)",
        note: "accepted as a talk"
    },
    {
        year: "2025",
        authors: "Liang Lee, Yi-Zhen Hsu, Shang-Hua N. Lin, Ching-Po Lin, Li-Hung Chang",
        title: "Investigating Implicit and Explicit Motor Adaptation Using an Explainable Deep Learning Approach",
        venue: "Taiwan Society of Cognitive Neuroscience Annual Meeting",
        note: "High Distinction Award, Excellent Student Paper Competition"
    },
    {
        year: "2024",
        authors: "Ken-Zen Chen & Liang Lee",
        title: "Implementing Large Language Models for Student Essay Assessment in MOOCs: Exploring Effectiveness of Prompt Engineering Methods",
        venue: "Open Education Global Conference"
    },
    {
        year: "2021",
        authors: "Yin-Fung Luk, Ken-Zen Chen, Liang Lee",
        title: "Discussion Forum Text Classification in Online Courses Assisted with BERT",
        venue: "Taiwan Association for Educational Communications and Technology Conference"
    }
];

const education: Education[] = [
    {
        degree: "PhD student, Computational Cognitive Science",
        institution: "TU Darmstadt",
        year: "2026 - Present",
        grade: "Human and Machine Cognition Lab"
    },
    {
        degree: "Master of Education, Cognition and Science Learning",
        institution: "National Yang Ming Chiao Tung University",
        year: "2019 - 2022",
        grade: "Institute of Education"
    },
    {
        degree: "Bachelor of Science, Electrophysics",
        institution: "National Yang Ming Chiao Tung University",
        year: "2014 - 2019",
        grade: "K-12 Science Teacher Education Course"
    }
];

const contacts: Contact[] = [
    { type: "Email", value: "liang.lee@tu-darmstadt.de", url: "mailto:liang.lee@tu-darmstadt.de" },
    { type: "GitHub", value: "github.com/liangleeTW", url: "https://github.com/liangleeTW" },
    { type: "Website", value: "liangleetw.github.io", url: "https://liangleetw.github.io/" },
    { type: "Lab", value: "hmc-lab.com", url: "https://hmc-lab.com/" }
];

const commands = {
    help: "Show available commands",
    about: "Display personal information",
    skills: "List technical skills",
    experience: "Display work experience",
    publications: "List papers and manuscripts",
    conferences: "List conference presentations",
    education: "Show educational background",
    contact: "Display contact information",
    social: "Show social media links",
    resume: "Download resume/CV",
    personal: "Open academic blog and photography page",
    clear: "Clear terminal screen",
    ls: "List portfolio commands",
    pwd: "Print working directory (shows current section)",
    whoami: "Display current user information",
    date: "Show current date and time",
    echo: "Echo back the input text",
    banner: "Display welcome banner",
    history: "Show command history"
};

export type { Project, Skill, Experience, Education, Contact, Publication, Conference, BioPart, TextPart, ExperienceDescription };
export { personalInfo, skills, projects, experiences, publications, conferences, education, contacts, commands };
