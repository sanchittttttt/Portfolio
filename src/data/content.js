export const profile = {
  name: "Sanchit Dubbewar",
  shortName: "Sanchit",
  tagline: "Software Engineer | AI & Systems Builder",
  bio: "3rd Year B.Tech in Computer Science & Business Systems at JSPM's Rajashri Shahu College of Engineering, Pune. I build AI-powered systems, full-stack products, and love turning complex problems into clean, working software.",
  email: "sanchitdubbewar03@gmail.com",
  phone: "+91 9404669496",
  location: "Pune, Maharashtra",
  links: {
    github: "https://github.com/sanchittttttt",
    linkedin: "https://www.linkedin.com/in/sanchit-dubbewar-a2816228a",
    leetcode: "https://leetcode.com/u/sanchittttttt_/",
    gfg: "https://www.geeksforgeeks.org/profile/sanchitduy1v5?tab=activity",
    resume: "https://drive.google.com/file/d/1G8qBpjjpWyjc4HGij6zwH8Gvq5oWrJj1/view?usp=drivesdk",
  },
  stats: [
    { label: "Year", value: "3rd Year" },
    { label: "Degree", value: "B.Tech CSBS" },
    { label: "College", value: "JSPM RSCOE" },
    { label: "Location", value: "Pune" },
  ],
  skills: {
    languages: ["Python", "Java", "C++", "JavaScript", "HTML", "CSS", "SQL"],
    frameworks: ["React.js", "Spring", "Spring Boot*", "FastAPI", "Flask"],
    ai_ml: [
      "Supervised Learning",
      "Unsupervised Learning",
      "Ensemble Methods",
      "TensorFlow",
      "scikit-learn",
      "OpenCV",
      "LangChain",
      "Hugging Face",
    ],
    tools: ["Git", "Docker", "MongoDB", "PostgreSQL", "Vercel", "AWS"],
  },
  skillNote: "* Currently learning Spring Boot",
};

export const projects = [
  {
    id: 1,
    title: "Samadhan Setu",
    subtitle: "AI-Powered Public Grievance Platform",
    description:
      "An intelligent civic tech platform that streamlines public grievance filing and resolution using AI. Citizens can submit issues, track status in real-time, and get AI-driven responses — bridging the gap between public and government.",
    tags: ["React", "Python", "AI/NLP", "MongoDB", "Civic Tech"],
    color: "#F5A623",
    colorLight: "#FFF4E0",
    github: "https://github.com/sanchittttttt/Samadhan-Setu",
    featured: true,
  },
  {
    id: 2,
    title: "Synapse AI",
    subtitle: "Drug Discovery & Molecule-Protein Binding Prediction",
    description:
      "AI-powered platform for accelerating drug discovery by predicting molecule-protein binding affinity. Uses deep learning models trained on biochemical datasets to assist researchers in identifying viable drug candidates faster.",
    tags: ["Python", "TensorFlow", "Bioinformatics", "Deep Learning", "FastAPI"],
    color: "#7C5CBF",
    colorLight: "#F0EBFF",
    github: "https://github.com/sanchittttttt/Synapse-AI",
    featured: true,
  },
  {
    id: 3,
    title: "PhysioCheck",
    subtitle: "Remote Physiotherapy Portal with Real-Time Motion Tracking",
    description:
      "A remote physiotherapy platform that uses computer vision and pose estimation to track patient movements in real time. Enables physiotherapists to monitor exercise correctness and provide feedback without in-person sessions.",
    tags: ["React", "OpenCV", "MediaPipe", "Python", "WebRTC"],
    color: "#2E9E74",
    colorLight: "#E6F7F1",
    github: "https://github.com/sanchittttttt/NewPhysioCheck",
    featured: true,
  },
  {
    id: 4,
    title: "Smart Rainwater Harvesting",
    subtitle: "AI-Powered Rainwater Management System",
    description:
      "Intelligent IoT + AI system for managing and optimizing rainwater harvesting. Monitors water levels, predicts rainfall patterns using ML, and automates pump control — reducing water waste and maximizing conservation.",
    tags: ["IoT", "Python", "ML", "Sensors", "Data Viz"],
    color: "#1A7EC8",
    colorLight: "#E6F2FB",
    github: "https://github.com/sanchittttttt/Smart-Rain-Water-Harvesting-System",
    featured: false,
  },
  {
    id: 5,
    title: "Credit Health Decision Coach",
    subtitle: "Smart Credit Decisions via Explainable AI",
    description:
      "A financial decision-support tool that analyzes credit health and provides explainable risk insights. Uses XAI techniques so users understand not just their score, but why — helping them make smarter financial choices.",
    tags: ["Python", "XAI", "SHAP", "React", "Finance ML"],
    color: "#E05A3A",
    colorLight: "#FFF0EC",
    github: "https://github.com/sanchittttttt/Credit-Health-Decision-Coach",
    featured: false,
  },
];

// Real wins & recognitions only
export const achievements = [
  {
    icon: "🏆",
    title: "Finalist — HackNova by Google GDGC",
    desc: "Reached the finals of Google's HackNova hackathon organised by GDGC JSPM RSCOE.",
    type: "hackathon",
    highlight: true,
  },
  {
    icon: "🥉",
    title: "3rd Rank — 1st Year CSBS Academics",
    desc: "Secured 3rd position in academics among all first-year Computer Science & Business Systems students at JSPM RSCOE.",
    type: "academic",
    highlight: true,
  },
  {
    icon: "🥈",
    title: "2nd Place — Carrom at Gandharv",
    desc: "Won silver at the inter-college Carrom competition held at the Gandharv cultural fest.",
    type: "sports",
    highlight: false,
  },
  {
    icon: "🔥",
    title: "LeetCode 50-Day Badge",
    desc: "Earned the LeetCode 50-Day streak badge — solving problems consistently for 50 consecutive days.",
    type: "coding",
    highlight: false,
  },
  {
    icon: "📐",
    title: "NLPC Project Competition",
    desc: "Presented and showcased project work at the NLPC inter-college project competition.",
    type: "competition",
    highlight: false,
  },
];

// Hackathon participations (shown separately)
export const hackathons = [
  { name: "HackNova — Google GDGC JSPM RSCOE", result: "Finalist 🏆", highlight: true },
  { name: "Techfiesta — PICT", result: "Participated" },
  { name: "Hack the Flame", result: "Participated" },
  { name: "MOSIP Hackathon — IIT Guwahati", result: "Participated" },
  { name: "HackMatrix — PCCOE", result: "Participated" },
  { name: "ByteQuest — Ramdeobaba University", result: "Participated" },
  { name: "Innerve — AIT", result: "Participated" },
  { name: "Capgemini Agentify Exceller", result: "Participated" },
];

export const extracurricular = [
  {
    icon: "∑",
    role: "Technical Team Lead",
    org: "RSCOE Mathematics Club",
    desc: "Led the technical team of the Mathematics Club at JSPM RSCOE — organizing events, workshops, and initiatives to foster mathematical thinking among students.",
    highlight: true,
  },
  {
    icon: "🎓",
    role: "Mentor — First Year Guidance Session",
    org: "JSPM RSCOE",
    desc: "Conducted a guidance session for first-year students, helping them navigate college life, academics, and early technical skill-building.",
    highlight: false,
  },
  {
    icon: "📅",
    role: "National Mathematics Day Celebration",
    org: "RSCOE Mathematics Club",
    desc: "Organised and executed events to celebrate National Mathematics Day, promoting the legacy of Srinivasa Ramanujan among students.",
    highlight: false,
  },
];

export const hobbies = [
  { emoji: "🍳", label: "Cooking" },
  { emoji: "✍️", label: "Writing Poems" },
  { emoji: "🎯", label: "Carrom" },
  { emoji: "🏐", label: "Volleyball" },
  { emoji: "♟️", label: "Chess" },
  { emoji: "📷", label: "Photography" },
];

export const poems = [
  {
    title: "Through This Ever Night",
    mood: "Reflective",
    moodColor: "#7C5CBF",
    moodBg: "#F0EBFF",
    lines: `I have so many dreams to chase in this ever night,
the child in me longs to wander
through spaces dark and infinite.

I have just stepped beyond that teen wonder,
gathering moments I'll always remember,
finding my path through this ever night.

In the years to come, I will live and create,
hoping the memories I forge remain evergreen.

When I grow old, I will sit quietly,
smiling at the echoes of a life fully lived.

And when death comes,
my final wish will be a gentle silence,
not the whisper of regrets untried.`,
  },
  {
    title: "Whenever I See Her",
    mood: "Romantic",
    moodColor: "#E05A3A",
    moodBg: "#FFF0EC",
    lines: `Every Now And Then,
Whenever I See Her,
This Heart Of Mine,
Which Is Boring And Plain,
Starts To Beat,
The Sounds Of Divine.

Even In The Rain, Or In The Summer,
The Eyes Of Mine, Which Have No Shine,
Start To Gain, Magical Early Sunshine

Every Other thing Gets Blur,
Whenever I See Her,
I Hope Our Eyes Align,
Hope She Will Be Mine.

Even In The Night Sky,
The Moon With So Much Shine,
Time Sure Flies By,
While Imagining Her Being Mine

All These Meaningless Thoughts Of Mine,
I Can't See Her Cryin,
Wish She Never Looses Her Shine,
I'm Sure I Will Be Fine.`,
  },
  {
    title: "Unwanted",
    mood: "Raw & Real",
    moodColor: "#1A7EC8",
    moodBg: "#E6F2FB",
    lines: `Those Silent Gazes
Filled with disgust,
And that chilling and harsh gust
Filled with resentment

Those moments when people cut me off
And those small unwanted talks
That classroom filled with people
Filled with laughter
yet no one was a true friend
That still shocks

These things made me feel lonely,
or something close enough to hurt.
Those gazes pierce my heart,
quiet, but sharp.

That gust cuts through me,
leaving me shivering, cold inside,
like I was standing still
as the world passed me by.

But what stung the most
was that unwanted feeling—
conversation feels forced,
not mutual or willing.`,
  },
  {
    title: "A Galaxy I'd Design",
    mood: "Romantic",
    moodColor: "#F5A623",
    moodBg: "#FFF4E0",
    lines: `If I could hang a star
Each time you crossed my mind,
The cosmos would be jealous
of the galaxy I'd design.

Imagine how pretty the night will shine,
With stars that twinkle,
and a moon so divine,
A celestial showcase, beyond compare,

Even that stunning night
Could not captivate me,
As much as I'm lost in your eyes.
Those stars might fade
in comparison to your dazzling smile,
A beauty that outshines,
Even that moon so divine.`,
  },
];
