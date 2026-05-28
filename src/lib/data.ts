import type { Project, ResearchItem, ExperienceItem, Certificate } from "@/types";

export const projects: Project[] = [
  {
    id: "neuralens",
    title: "NeuraLens",
    tagline: "AI-Powered Visual Intelligence Engine",
    description:
      "A real-time computer vision platform that interprets scenes, detects anomalies, and generates contextual insights — designed for edge deployment.",
    problem:
      "Traditional surveillance and monitoring systems produce raw footage with no semantic understanding, creating bottlenecks where human reviewers miss critical events in high-volume streams.",
    process:
      "Built a custom lightweight CNN backbone optimized for edge inference, integrated attention mechanisms for spatial context, and developed a streaming WebSocket API for real-time delivery. Trained on 50K+ annotated frames.",
    outcome:
      "Achieved 94% detection accuracy at 28ms inference latency on CPU-only hardware. Deployed at a university lab with 12 active camera streams.",
    stack: ["Python", "PyTorch", "OpenCV", "FastAPI", "WebSockets", "Docker", "Next.js"],
    color: "#6366f1",
    gradient: "from-indigo-500/20 via-violet-500/10 to-transparent",
    year: "2024",
    category: "AI / Computer Vision",
    metrics: [
      { label: "Detection Accuracy", value: "94%" },
      { label: "Inference Latency", value: "28ms" },
      { label: "Camera Streams", value: "12" },
    ],
    link: "#",
  },
  {
    id: "flowstate",
    title: "FlowState",
    tagline: "Cognitive Performance Operating System",
    description:
      "A focus and productivity platform that models your cognitive rhythms, predicts peak performance windows, and adapts your environment accordingly.",
    problem:
      "Knowledge workers lose 4+ hours daily to context switching and poorly timed deep work sessions. Existing tools track time — they don't understand cognition.",
    process:
      "Combined biometric signals (keyboard dynamics, scroll patterns, response latency) with a time-series LSTM model to classify cognitive states. Built ambient UI that subtly signals flow vs. fatigue states.",
    outcome:
      "Beta cohort of 200 users reported 38% improvement in deep work session length. Prediction accuracy for flow state: 81%.",
    stack: ["TypeScript", "Next.js", "TensorFlow.js", "PostgreSQL", "Prisma", "Vercel"],
    color: "#06b6d4",
    gradient: "from-cyan-500/20 via-blue-500/10 to-transparent",
    year: "2024",
    category: "AI / Productivity",
    metrics: [
      { label: "Deep Work Improvement", value: "38%" },
      { label: "State Prediction Accuracy", value: "81%" },
      { label: "Beta Users", value: "200" },
    ],
    link: "#",
  },
  {
    id: "ariadne",
    title: "Ariadne",
    tagline: "Autonomous Research Intelligence System",
    description:
      "An LLM-powered research orchestration agent that conducts multi-step literature synthesis, identifies research gaps, and produces structured academic briefs.",
    problem:
      "Academic research requires traversing thousands of papers to find connections. Manual literature review is the single biggest time sink in research workflows.",
    process:
      "Built a RAG pipeline with semantic chunking, citation graph construction, and a multi-agent reasoning layer. The system decomposes research questions into sub-tasks and synthesizes findings with full provenance tracking.",
    outcome:
      "Reduced literature review time by 70% in internal testing. Presented at an inter-university AI symposium. 3 research teams adopted it for ongoing projects.",
    stack: ["Python", "LangChain", "Pinecone", "Claude API", "React", "FastAPI", "Neo4j"],
    color: "#a855f7",
    gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
    year: "2023",
    category: "AI / Research Tools",
    metrics: [
      { label: "Review Time Saved", value: "70%" },
      { label: "Research Teams Adopted", value: "3" },
      { label: "Papers Indexed", value: "50K+" },
    ],
    link: "#",
  },
  {
    id: "quantumboard",
    title: "QuantumBoard",
    tagline: "Live Algorithm Visualization Engine",
    description:
      "An interactive platform that renders complex algorithms as living, breathing visual systems — making CS concepts tangible and deeply intuitive.",
    problem:
      "Algorithm education is still dominated by static diagrams and pseudocode. Students understand steps but never develop spatial intuition for data structures and computation flows.",
    process:
      "Developed a declarative animation DSL that converts algorithm state changes into smooth canvas animations. Built 40+ visualizations spanning sorting, graphs, trees, and dynamic programming.",
    outcome:
      "10K+ sessions logged. Featured by 3 professors as primary teaching supplement. Average session time: 18 minutes — 6× industry benchmark for EdTech.",
    stack: ["TypeScript", "React", "Canvas API", "D3.js", "Zustand", "Vercel"],
    color: "#f59e0b",
    gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
    year: "2023",
    category: "EdTech / Visualization",
    metrics: [
      { label: "Sessions", value: "10K+" },
      { label: "Avg Session Time", value: "18 min" },
      { label: "Visualizations", value: "40+" },
    ],
    link: "#",
  },
];

export const researchItems: ResearchItem[] = [
  {
    id: "r1",
    title: "Attention Drift in Long-Context Language Models: A Behavioral Analysis",
    abstract:
      "This study investigates how transformer attention distributions shift across position as context length grows, revealing systematic 'attention collapse' patterns that degrade factual consistency in extended generations.",
    tags: ["LLMs", "Attention Mechanisms", "NLP", "Interpretability"],
    status: "In Progress",
    year: "2025",
    venue: "Targeting NeurIPS 2025",
  },
  {
    id: "r2",
    title: "Edge-Optimized Neural Architectures for Real-Time Scene Understanding",
    abstract:
      "We propose a family of lightweight convolutional architectures that achieve competitive accuracy benchmarks on object detection tasks while operating within the compute budget of commodity edge hardware.",
    tags: ["Computer Vision", "Edge AI", "Model Compression", "Inference"],
    status: "Published",
    year: "2024",
    venue: "IEEE ISCAS 2024",
  },
  {
    id: "r3",
    title: "Cognitive State Inference from Implicit Behavioral Signals",
    abstract:
      "A novel approach to estimating human cognitive load and flow state using passive keyboard dynamics and interaction pattern analysis, validated against EEG ground truth signals.",
    tags: ["HCI", "Cognitive Science", "Time-Series ML", "UX"],
    status: "In Progress",
    year: "2024",
    venue: "Targeting CHI 2025",
  },
  {
    id: "r4",
    title: "RAG Pipeline Architectures for Multi-Hop Scientific Reasoning",
    abstract:
      "Comparative analysis of retrieval-augmented generation architectures for academic literature synthesis, evaluating precision, recall, and hallucination rates across citation graph traversal strategies.",
    tags: ["RAG", "Information Retrieval", "Knowledge Graphs", "LLMs"],
    status: "Concept",
    year: "2025",
    venue: "Early Stage",
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: "e1",
    role: "Technical Lead",
    org: "Coding Club — Manipal University Jaipur",
    period: "2023 – Present",
    description:
      "Leading a 40-member technical community. Designed the annual hackathon framework, mentored 15 project teams, and architected the club's internal tooling stack. Hosted 3 workshops on AI/ML fundamentals reaching 200+ attendees.",
    tags: ["Leadership", "Mentorship", "Community Building"],
    type: "leadership",
  },
  {
    id: "e2",
    role: "AI Research Intern",
    org: "IIT Jodhpur — AI & Robotics Lab",
    period: "Summer 2024",
    description:
      "Collaborated on edge AI research focused on lightweight vision models for robotics applications. Implemented custom training pipelines, contributed to benchmark datasets, and co-authored a conference submission.",
    tags: ["PyTorch", "Computer Vision", "Research", "Robotics"],
    type: "research",
  },
  {
    id: "e3",
    role: "Full-Stack Developer",
    org: "Stealth AI Startup",
    period: "2024",
    description:
      "Contracted to architect the core product platform for a seed-stage AI startup. Delivered a production-grade Next.js + FastAPI stack with real-time inference pipeline integration. Product launched to 500 waitlist users.",
    tags: ["Next.js", "FastAPI", "LLMs", "Startup"],
    type: "work",
  },
  {
    id: "e4",
    role: "Product Strategy Intern",
    org: "Razorpay",
    period: "Winter 2023",
    description:
      "Worked within the growth team to analyze fintech user flows, build cohort models in Python, and present data-backed product recommendations to senior leadership. One recommendation was shipped in Q1 2024.",
    tags: ["Product", "Data Analysis", "Fintech", "Strategy"],
    type: "work",
  },
];

export const certificates: Certificate[] = [
  {
    id: "c1",
    name: "Deep Learning Specialization",
    issuer: "Coursera × DeepLearning.AI",
    year: "2023",
    color: "#06b6d4",
    icon: "brain",
  },
  {
    id: "c2",
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2023",
    color: "#f59e0b",
    icon: "cloud",
  },
  {
    id: "c3",
    name: "TensorFlow Developer Certificate",
    issuer: "Google",
    year: "2024",
    color: "#6366f1",
    icon: "cpu",
  },
  {
    id: "c4",
    name: "CS50: Introduction to AI with Python",
    issuer: "Harvard / edX",
    year: "2022",
    color: "#a855f7",
    icon: "graduation-cap",
  },
  {
    id: "c5",
    name: "System Design Fundamentals",
    issuer: "Educative",
    year: "2024",
    color: "#10b981",
    icon: "layers",
  },
  {
    id: "c6",
    name: "Hackathon Winner — HackJaipur 2024",
    issuer: "HackJaipur Foundation",
    year: "2024",
    color: "#f97316",
    icon: "trophy",
  },
];

export const skillCategories = [
  {
    name: "AI / ML",
    color: "#6366f1",
    skills: [
      { name: "PyTorch", level: 90 },
      { name: "TensorFlow", level: 82 },
      { name: "Computer Vision", level: 88 },
      { name: "NLP / LLMs", level: 85 },
      { name: "RAG Systems", level: 80 },
      { name: "Data Science", level: 78 },
    ],
  },
  {
    name: "Engineering",
    color: "#06b6d4",
    skills: [
      { name: "TypeScript", level: 92 },
      { name: "Python", level: 94 },
      { name: "React / Next.js", level: 90 },
      { name: "Node.js", level: 82 },
      { name: "FastAPI", level: 85 },
      { name: "C++", level: 72 },
    ],
  },
  {
    name: "Infrastructure",
    color: "#a855f7",
    skills: [
      { name: "Docker", level: 80 },
      { name: "AWS", level: 74 },
      { name: "PostgreSQL", level: 82 },
      { name: "Redis", level: 70 },
      { name: "Git / CI/CD", level: 88 },
      { name: "Linux", level: 80 },
    ],
  },
  {
    name: "Design & Strategy",
    color: "#f59e0b",
    skills: [
      { name: "Figma", level: 78 },
      { name: "Product Thinking", level: 85 },
      { name: "Research Writing", level: 88 },
      { name: "Systems Design", level: 80 },
    ],
  },
];
