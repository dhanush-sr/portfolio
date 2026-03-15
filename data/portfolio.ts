export const profile = {
  name: "Dhanush Shankar Reddy",
  title: "AI & Machine Learning Engineer",
  tagline: "Building AI-powered systems that bridge computer vision, machine learning, and real-world applications.",
  about: "AI & ML undergraduate at PES University passionate about building intelligent systems and AI-driven products. I focus on machine learning, computer vision, LLMs, and full-stack AI products — engineering solutions from perception to decision.",
  email: "dhanushshankarreddy@gmail.com",
  github: "https://github.com/dhanush-sr",
  linkedin: "https://www.linkedin.com/in/dhanush-shankar-reddy-abb4553a4/",
  location: "Bengaluru, India",
  interests: [
    "Machine Learning",
    "Computer Vision",
    "LLMs",
    "Full-Stack AI Products",
    "Entrepreneurial Tech",
    "Intelligent Automation",
  ],
};

export const education = [
  {
    id: 1,
    institution: "PES University",
    degree: "B.Tech — Artificial Intelligence & Machine Learning",
    period: "2024 – 2028 (Expected)",
    gpa: "7.81 CGPA",
    location: "Bengaluru, India",
    highlight: true,
  },
  {
    id: 2,
    institution: "Pre-University College",
    degree: "Science (PCM + CS)",
    period: "Completed 2024",
    gpa: "96.8%",
    location: "India",
    highlight: false,
  },
];

export const skills = [
  {
    category: "Languages",
    icon: "code",
    color: "blue",
    items: ["Python", "C", "C++", "JavaScript", "HTML / CSS", "SQL"],
  },
  {
    category: "Frameworks & Tools",
    icon: "tool",
    color: "violet",
    items: ["React.js", "Node.js", "Express.js", "scikit-learn", "MediaPipe", "Git", "GitHub"],
  },
  {
    category: "Databases",
    icon: "database",
    color: "cyan",
    items: ["MongoDB", "MongoDB Atlas"],
  },
  {
    category: "AI / ML",
    icon: "brain",
    color: "violet",
    items: ["LLMs", "Computer Vision", "Image Recognition", "EfficientNet", "Grad-CAM", "Fine-Tuning BERT", "AI Fluency"],
  },
  {
    category: "Concepts",
    icon: "lightbulb",
    color: "blue",
    items: ["Data Structures", "OOP", "Problem Solving", "Explainable AI", "Edge Inference"],
  },
];

export const projects = [
  {
    id: 1,
    title: "KisanShield",
    subtitle: "AI-Powered Crop Diagnostic System",
    emoji: "🌿",
    color: "green",
    problem:
      "Smallholder farmers suffer billions in crop losses annually due to undetected plant diseases. Existing diagnostic tools are expensive, inaccurate, or require expert intervention.",
    approach:
      "Built a hybrid AI architecture combining an EfficientNet-B0 CNN perception layer with a Llama-based LLM reasoning engine. Integrated Grad-CAM heatmaps for visual explainability and active neuron dropout for optimized edge inference.",
    outcome:
      "Achieved 99.5% diagnostic accuracy across 38 crop diseases. Included a financial ROI calculator that estimates crop loss and treatment value — empowering farmers with actionable data.",
    tools: ["Python", "EfficientNet-B0", "LLaMA", "Grad-CAM", "scikit-learn", "React", "Node.js"],
    highlights: ["99.5% Accuracy", "Grad-CAM Explainability", "Edge Optimized", "ROI Calculator"],
    featured: true,
  },
  {
    id: 2,
    title: "AURA",
    subtitle: "Advanced User Response Agent",
    emoji: "✋",
    color: "blue",
    problem:
      "Traditional HCI (human-computer interaction) relies entirely on physical peripherals, excluding touchless and hands-free workflows for accessibility and specialized environments.",
    approach:
      "Built a real-time gesture-controlled interaction system using MediaPipe hand tracking. Engineered a gesture recognition pipeline that maps detected hand poses to application-level system actions.",
    outcome:
      "Delivered a fully touchless HCI system capable of real-time inference with sub-50ms latency. Demonstrated at Vichaar Ideathon as part of a multimodal women's safety system.",
    tools: ["Python", "MediaPipe", "OpenCV", "JavaScript", "WebSockets"],
    highlights: ["Real-Time Hand Tracking", "< 50ms Latency", "System Action Mapping", "Multimodal"],
    featured: true,
  },
  {
    id: 3,
    title: "Civic AI Assistant",
    subtitle: "AI-Powered Civic Reporting Platform",
    emoji: "🏙️",
    color: "violet",
    problem:
      "Citizens lack an efficient channel to report civic issues — current methods are manual, fragmented, and rarely generate actionable reports for authorities.",
    approach:
      "Built a full-stack platform where users upload photos of civic issues or describe problems in natural language. An AI pipeline converts unstructured input into structured complaint reports routed to relevant authorities.",
    outcome:
      "Won 4th Place at the AI Impact Pre-Summit Hackathon. The platform demonstrated the power of combining vision and language AI to automate civic reporting workflows.",
    tools: ["React", "Node.js", "Express", "MongoDB Atlas", "Computer Vision", "NLP"],
    highlights: ["🏆 4th Place Hackathon", "Vision + NLP Pipeline", "Auto-Structured Reports", "Full-Stack"],
    featured: false,
  },
];

export const experience = [
  {
    id: 1,
    role: "Junior Business Development Member",
    org: "AIESEC in Bengaluru",
    type: "Leadership & BD",
    period: "2024 – Present",
    color: "blue",
    responsibilities: [
      "Led outreach campaigns targeting partner organizations and universities",
      "Developed partnership frameworks to connect AIESEC with local businesses",
      "Collaborated on cross-functional business development initiatives",
    ],
  },
  {
    id: 2,
    role: "Technical Team Member",
    org: "The Alocoding Club",
    type: "Technical",
    period: "2024 – Present",
    color: "violet",
    responsibilities: [
      "Collaborated on technical projects within a team-based environment",
      "Participated in software development and engineering initiatives",
      "Contributed to club-wide coding challenges and solution reviews",
    ],
  },
];

export const achievements = [
  {
    id: 1,
    place: "1st",
    badge: "🥇",
    event: "Vichaar Ideathon",
    title: "Multimodal Women's Safety System",
    description:
      "Designed and built a real-time multimodal safety system integrating voice keyword detection, scream detection, gesture recognition, behavioral anomaly detection, and a privacy-first geolocation alert system.",
    tags: ["Computer Vision", "NLP", "Anomaly Detection", "Geolocation", "Real-Time AI"],
    color: "gold",
  },
  {
    id: 2,
    place: "4th",
    badge: "🏅",
    event: "AI Impact Pre-Summit Hackathon",
    title: "Civic AI Assistant",
    description:
      "Built and presented the Civic AI Assistant platform — an AI-powered civic complaint system that converts image + text input into structured authority reports.",
    tags: ["Full-Stack", "Vision AI", "NLP", "React", "MongoDB"],
    color: "blue",
  },
];

export const certifications = [
  {
    id: 1,
    name: "Fine-Tuning Large Language Models (BERT)",
    issuer: "DeepLearning.AI",
    icon: "brain",
    color: "violet",
  },
  {
    id: 2,
    name: "AI Fluency",
    issuer: "Anthropic",
    icon: "sparkles",
    color: "blue",
  },
  {
    id: 3,
    name: "AI Frameworks",
    issuer: "Anthropic",
    icon: "layers",
    color: "cyan",
  },
];
