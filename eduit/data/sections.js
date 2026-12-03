export const sections = [
  {
    slug: "it-basics",
    title: "IT Basics",
    icon: "💻",
    color: "#2563eb",
    tagline: "Understand the machines and networks behind everything.",
    description:
      "Start here. Learn how computers work, how data travels, and the everyday tools every IT person uses.",
    lessons: [
      {
        id: "itb-1",
        title: "What Is a Computer?",
        description: "Meet the CPU, memory, storage and how they work together to run your apps.",
        level: "Beginner",
        minutes: 8,
      },
      {
        id: "itb-2",
        title: "Operating Systems 101",
        description: "See what Windows, macOS and Linux actually do and why every device needs one.",
        level: "Beginner",
        minutes: 10,
      },
      {
        id: "itb-3",
        title: "How the Internet Works",
        description: "Follow a web page from a server to your screen through IP addresses and DNS.",
        level: "Beginner",
        minutes: 12,
      },
      {
        id: "itb-4",
        title: "Networking Basics",
        description: "Routers, switches, Wi-Fi and what a home or office network is made of.",
        level: "Beginner",
        minutes: 12,
      },
      {
        id: "itb-5",
        title: "Files, Folders and Backups",
        description: "Organise your data sensibly and learn the 3-2-1 backup rule.",
        level: "Beginner",
        minutes: 7,
      },
      {
        id: "itb-6",
        title: "Troubleshooting Like a Pro",
        description: "A calm, repeatable method for fixing problems: restart, isolate, test, document.",
        level: "Beginner",
        minutes: 9,
      },
    ],
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    icon: "🔐",
    color: "#7c3aed",
    tagline: "Stay safe online and learn how defenders think.",
    description:
      "Learn the habits and concepts that protect people and organisations from the most common attacks.",
    lessons: [
      {
        id: "sec-1",
        title: "Why Security Matters",
        description: "Understand what attackers want and the CIA triad: confidentiality, integrity, availability.",
        level: "Beginner",
        minutes: 8,
      },
      {
        id: "sec-2",
        title: "Strong Passwords and MFA",
        description: "Build better passwords, use a password manager and turn on multi-factor authentication.",
        level: "Beginner",
        minutes: 9,
      },
      {
        id: "sec-3",
        title: "Spotting Phishing",
        description: "Recognise fake emails, links and messages before they trick you.",
        level: "Beginner",
        minutes: 10,
      },
      {
        id: "sec-4",
        title: "Malware Explained",
        description: "Viruses, ransomware and spyware: how they spread and how to defend against them.",
        level: "Beginner",
        minutes: 11,
      },
      {
        id: "sec-5",
        title: "Safe Browsing and Wi-Fi",
        description: "HTTPS, public Wi-Fi risks and when a VPN does and doesn't help.",
        level: "Beginner",
        minutes: 8,
      },
      {
        id: "sec-6",
        title: "Encryption in Plain English",
        description: "How scrambling data keeps messages and files private.",
        level: "Intermediate",
        minutes: 12,
      },
    ],
  },
  {
    slug: "cloud-computing",
    title: "Cloud Computing",
    icon: "☁️",
    color: "#0891b2",
    tagline: "Rent computing power instead of buying it.",
    description:
      "Discover what \"the cloud\" really is and how modern apps are built and run on it.",
    lessons: [
      {
        id: "cld-1",
        title: "What Is the Cloud?",
        description: "Cloud computing in simple terms: on-demand servers, storage and services.",
        level: "Beginner",
        minutes: 8,
      },
      {
        id: "cld-2",
        title: "IaaS, PaaS and SaaS",
        description: "Compare the three service models using a pizza-night analogy.",
        level: "Beginner",
        minutes: 10,
      },
      {
        id: "cld-3",
        title: "Regions and Availability Zones",
        description: "Why cloud providers have data centres worldwide and how that keeps apps online.",
        level: "Beginner",
        minutes: 9,
      },
      {
        id: "cld-4",
        title: "Storage and Databases",
        description: "Object storage, file storage and databases: choosing the right place for your data.",
        level: "Beginner",
        minutes: 12,
      },
      {
        id: "cld-5",
        title: "Cloud Security and Costs",
        description: "The shared responsibility model and simple habits that prevent surprise bills.",
        level: "Intermediate",
        minutes: 11,
      },
      {
        id: "cld-6",
        title: "Deploying Your First Site",
        description: "Publish a website with a hosting service like AWS Amplify, step by step.",
        level: "Intermediate",
        minutes: 14,
      },
    ],
  },
];

export function getSection(slug) {
  return sections.find((s) => s.slug === slug);
}

export const allLessonIds = sections.flatMap((s) => s.lessons.map((l) => l.id));
