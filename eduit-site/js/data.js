/* EduIT lesson content. Edit this file to add or change lessons. */
window.EDUIT_DATA = [
  {
    slug: "it-basics",
    title: "IT Basics",
    icon: "💻",
    color: "#2563eb",
    tagline: "Understand the machines and networks behind everything.",
    description: "Start here. Learn how computers work, how data travels, and the everyday habits every IT person uses.",
    lessons: [
      {
        id: "itb-1",
        title: "What Is a Computer?",
        description: "Meet the CPU, memory and storage, and how they work together to run your apps.",
        level: "Beginner",
        minutes: 8,
        content: [
          "A computer is a machine that takes in information (input), works on it (processing), keeps it somewhere (storage) and shows you the result (output). Typing a message, saving it and seeing it on screen uses all four steps.",
          "The CPU is the computer's brain: it follows instructions, billions of times per second. RAM is its short-term memory, holding whatever you're working on right now. Storage, such as an SSD, is long-term memory that keeps your files even when the power is off."
        ],
        points: [
          "Input, processing, storage and output are the four basic jobs.",
          "The CPU does the thinking; RAM is fast, temporary memory.",
          "Storage keeps your files when the computer is switched off."
        ],
        quiz: {
          question: "Which part of a computer acts as its short-term memory?",
          options: ["RAM", "Storage drive", "Monitor"],
          answer: 0,
          explanation: "RAM holds the data and programs you're using right now, and it's cleared when the power goes off."
        }
      },
      {
        id: "itb-2",
        title: "Operating Systems 101",
        description: "See what Windows, macOS and Linux actually do and why every device needs one.",
        level: "Beginner",
        minutes: 10,
        content: [
          "An operating system (OS) is the main program that runs a computer. It manages the hardware, starts and stops apps, organises files and gives you a way to interact with the machine through windows, icons and menus.",
          "Common operating systems include Windows, macOS, Linux, Android and iOS. Apps are built for a particular OS, which is why some programs only work on certain devices."
        ],
        points: [
          "The OS sits between you, your apps and the hardware.",
          "Windows, macOS, Linux, Android and iOS are all operating systems.",
          "Keeping your OS updated fixes bugs and security problems."
        ],
        quiz: {
          question: "What is the main job of an operating system?",
          options: ["Make the screen brighter", "Manage the hardware and run apps", "Connect to Wi-Fi only"],
          answer: 1,
          explanation: "The OS coordinates hardware and software so everything else can work."
        }
      },
      {
        id: "itb-3",
        title: "How the Internet Works",
        description: "Follow a web page from a server to your screen through IP addresses and DNS.",
        level: "Beginner",
        minutes: 12,
        content: [
          "The internet is a huge network of connected computers. Every device has an IP address, like a postal address, so data knows where to go. Information travels in small pieces called packets, which are put back together at the other end.",
          "People prefer names like example.com to numbers. DNS, the Domain Name System, works like a phone book that turns a website name into the IP address of the server hosting it."
        ],
        points: [
          "An IP address identifies a device on a network.",
          "Data is sent as packets and reassembled when it arrives.",
          "DNS translates website names into IP addresses."
        ],
        quiz: {
          question: "What does DNS do?",
          options: ["Encrypts your passwords", "Translates domain names into IP addresses", "Speeds up your Wi-Fi"],
          answer: 1,
          explanation: "DNS looks up the IP address that belongs to a domain name so your browser can find the server."
        }
      },
      {
        id: "itb-4",
        title: "Networking Basics",
        description: "Routers, switches, Wi-Fi and what a home or office network is made of.",
        level: "Beginner",
        minutes: 12,
        content: [
          "A network connects devices so they can share data. A small network in your home or office is a LAN (local area network). A WAN (wide area network) covers a large area; the internet is the biggest WAN of all.",
          "A switch connects devices inside a network. A router connects your network to other networks, such as the internet, and directs traffic between them. Wi-Fi simply lets devices join the network without cables."
        ],
        points: [
          "LAN means local network; WAN covers wider areas.",
          "Switches link devices; routers link networks.",
          "Your home router usually combines routing, switching and Wi-Fi in one box."
        ],
        quiz: {
          question: "Which device connects your home network to the internet?",
          options: ["Router", "Keyboard", "Printer"],
          answer: 0,
          explanation: "A router passes traffic between your local network and the wider internet."
        }
      },
      {
        id: "itb-5",
        title: "Files, Folders and Backups",
        description: "Organise your data sensibly and learn the 3-2-1 backup rule.",
        level: "Beginner",
        minutes: 7,
        content: [
          "Good file habits save time. Use clear names, group related files in folders and avoid piling everything on the desktop. Dates in file names (like 2026-12-02) help keep things in order.",
          "Drives fail and laptops get lost, so back up anything you can't replace. A popular guide is the 3-2-1 rule: keep three copies of your data, on two different types of storage, with one copy stored somewhere else."
        ],
        points: [
          "Clear names and folders make files easy to find.",
          "Back up anything you can't afford to lose.",
          "3-2-1: three copies, two storage types, one off-site."
        ],
        quiz: {
          question: "In the 3-2-1 backup rule, what does the '1' stand for?",
          options: ["One password", "One copy stored off-site", "One backup per year"],
          answer: 1,
          explanation: "Keeping one copy elsewhere (such as in the cloud) protects you from fire, theft or flooding."
        }
      },
      {
        id: "itb-6",
        title: "Troubleshooting Like a Pro",
        description: "A calm, repeatable method for fixing problems: define, isolate, test, document.",
        level: "Beginner",
        minutes: 9,
        content: [
          "Good troubleshooting is a habit, not magic. First, find out exactly what is wrong and what changed recently. Then try the simplest fixes, such as restarting or checking cables, before anything complicated.",
          "Change one thing at a time so you know what worked. When it's fixed, write down the problem and the solution. Next time (or for a teammate) you'll solve it faster."
        ],
        points: [
          "Describe the problem precisely and note what changed.",
          "Try simple fixes first and change one thing at a time.",
          "Document the solution for next time."
        ],
        quiz: {
          question: "What's a good first step when something stops working?",
          options: ["Change several settings at once", "Find out exactly what's wrong and what changed", "Reinstall everything"],
          answer: 1,
          explanation: "Understanding the problem first stops you from making things worse and points you to the real cause."
        }
      }
    ]
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    icon: "🔐",
    color: "#7c3aed",
    tagline: "Stay safe online and learn how defenders think.",
    description: "Learn the habits and concepts that protect people and organisations from the most common attacks.",
    lessons: [
      {
        id: "sec-1",
        title: "Why Security Matters",
        description: "Understand what attackers want and the CIA triad: confidentiality, integrity, availability.",
        level: "Beginner",
        minutes: 8,
        content: [
          "Cybersecurity is about protecting computers, accounts and data from people who shouldn't have access. Attackers want things like money, personal details, or simply to cause disruption.",
          "Security experts use the CIA triad to describe what they protect. Confidentiality means only the right people can see data. Integrity means data hasn't been tampered with. Availability means systems are working when you need them."
        ],
        points: [
          "Security protects systems, accounts and data.",
          "CIA stands for confidentiality, integrity and availability.",
          "Most attacks target people and habits, not just technology."
        ],
        quiz: {
          question: "In the CIA triad, what does 'Integrity' mean?",
          options: ["Data is kept secret", "Data hasn't been altered improperly", "Systems are always online"],
          answer: 1,
          explanation: "Integrity means information is accurate and hasn't been changed by someone who shouldn't."
        }
      },
      {
        id: "sec-2",
        title: "Strong Passwords and MFA",
        description: "Build better passwords, use a password manager and turn on multi-factor authentication.",
        level: "Beginner",
        minutes: 9,
        content: [
          "Length beats complexity. A long passphrase made of several random words is stronger and easier to remember than a short jumble of symbols. Most importantly, use a different password for every account, so one leak doesn't unlock everything.",
          "A password manager remembers all those passwords for you. Add multi-factor authentication (MFA), a second proof like an app code or security key, and a stolen password alone is no longer enough."
        ],
        points: [
          "Long, unique passphrases are best.",
          "A password manager makes unique passwords practical.",
          "Turn on MFA wherever it's offered."
        ],
        quiz: {
          question: "Which is the best approach to passwords?",
          options: [
            "One memorable password for every site",
            "A long, unique password per account, kept in a password manager",
            "Change a single letter for each new site"
          ],
          answer: 1,
          explanation: "Unique passwords limit the damage of any single breach, and a manager makes them easy to use."
        }
      },
      {
        id: "sec-3",
        title: "Spotting Phishing",
        description: "Recognise fake emails, links and messages before they trick you.",
        level: "Beginner",
        minutes: 10,
        content: [
          "Phishing is when someone pretends to be a trusted company or person to trick you into clicking a link, opening a file or giving up a password. It's one of the most common ways accounts get taken over.",
          "Warning signs include urgent threats, a sender address that looks slightly off, links that go somewhere unexpected, and unexpected attachments. If in doubt, don't click. Visit the real website by typing its address yourself, or contact the sender another way."
        ],
        points: [
          "Be suspicious of urgency and unexpected requests.",
          "Check the sender and hover over links before clicking.",
          "Go to the official site yourself instead of using the link."
        ],
        quiz: {
          question: "An email says your account will close unless you 'verify now' using its link. What should you do?",
          options: ["Click quickly before it closes", "Go to the official website yourself and check there", "Forward it to all your friends"],
          answer: 1,
          explanation: "Urgency is a classic phishing trick. Checking directly on the official site is safe."
        }
      },
      {
        id: "sec-4",
        title: "Malware Explained",
        description: "Viruses, ransomware and spyware: how they spread and how to defend against them.",
        level: "Beginner",
        minutes: 11,
        content: [
          "Malware is software designed to cause harm. Viruses and worms spread between computers, spyware secretly watches what you do, trojans pretend to be useful programs, and ransomware locks your files until you pay.",
          "Most malware arrives through email attachments, dodgy downloads and out-of-date software. Keep your system and apps updated, only install software from trusted sources, use security software, and keep backups so you can recover without paying anyone."
        ],
        points: [
          "Malware is any software built to cause harm.",
          "Updates, trusted downloads and security software reduce risk.",
          "Backups are your best defence against ransomware."
        ],
        quiz: {
          question: "Which type of malware locks your files and demands payment?",
          options: ["Spyware", "Ransomware", "Adware"],
          answer: 1,
          explanation: "Ransomware encrypts files and demands a ransom. Offline backups help you recover."
        }
      },
      {
        id: "sec-5",
        title: "Safe Browsing and Wi-Fi",
        description: "HTTPS, public Wi-Fi risks and when a VPN does and doesn't help.",
        level: "Beginner",
        minutes: 8,
        content: [
          "A padlock and 'https' in the address bar mean the connection between you and the site is encrypted. They don't prove the site itself is honest, because scammers can use HTTPS too.",
          "Public Wi-Fi is convenient but shared with strangers, so avoid sensitive logins when you can, and prefer sites that use HTTPS. A VPN encrypts your traffic between your device and the VPN provider, which helps on untrusted networks, but it won't stop phishing or malware."
        ],
        points: [
          "HTTPS protects the connection, not the site's honesty.",
          "Be careful with sensitive logins on public Wi-Fi.",
          "A VPN helps on untrusted networks but isn't a cure-all."
        ],
        quiz: {
          question: "Does a padlock icon mean a website is trustworthy?",
          options: ["Yes, always", "No, it only means the connection is encrypted", "Only on mobile"],
          answer: 1,
          explanation: "Even fake sites can use HTTPS, so still check the address and be careful what you enter."
        }
      },
      {
        id: "sec-6",
        title: "Encryption in Plain English",
        description: "How scrambling data keeps messages and files private.",
        level: "Intermediate",
        minutes: 12,
        content: [
          "Encryption scrambles readable data (plaintext) into unreadable data (ciphertext) using a key. Only someone with the right key can turn it back. It protects messages, stored files and web traffic.",
          "With symmetric encryption, the same key locks and unlocks the data. With asymmetric encryption there are two keys: a public key anyone can use to lock a message and a private key that only you hold to unlock it. Secure websites use both together."
        ],
        points: [
          "Encryption turns plaintext into ciphertext using a key.",
          "Symmetric uses one shared key; asymmetric uses a public/private pair.",
          "Keep private keys and passwords secret."
        ],
        quiz: {
          question: "What is encrypted data called?",
          options: ["Plaintext", "Ciphertext", "Metadata"],
          answer: 1,
          explanation: "Ciphertext is the scrambled output of encryption, unreadable without the key."
        }
      }
    ]
  },
  {
    slug: "cloud-computing",
    title: "Cloud Computing",
    icon: "☁️",
    color: "#0891b2",
    tagline: "Rent computing power instead of buying it.",
    description: "Discover what \"the cloud\" really is and how modern apps are built and run on it.",
    lessons: [
      {
        id: "cld-1",
        title: "What Is the Cloud?",
        description: "Cloud computing in simple terms: on-demand servers, storage and services.",
        level: "Beginner",
        minutes: 8,
        content: [
          "\"The cloud\" simply means using computers in someone else's data centre over the internet. Instead of buying and maintaining your own servers, you rent what you need, when you need it.",
          "You usually pay only for what you use, and you can scale up for a busy day and back down afterwards. Streaming a film, saving photos online or running a website are all everyday examples."
        ],
        points: [
          "The cloud is other people's computers, accessed over the internet.",
          "You rent resources on demand instead of buying hardware.",
          "Pay-as-you-go pricing and easy scaling are the big benefits."
        ],
        quiz: {
          question: "What is a key benefit of cloud computing?",
          options: ["You must buy servers upfront", "Resources on demand with pay-as-you-go pricing", "It never needs the internet"],
          answer: 1,
          explanation: "On-demand resources and usage-based pricing remove the need for big upfront investments."
        }
      },
      {
        id: "cld-2",
        title: "IaaS, PaaS and SaaS",
        description: "Compare the three service models using a pizza-night analogy.",
        level: "Beginner",
        minutes: 10,
        content: [
          "Cloud services come in three main flavours. IaaS (Infrastructure as a Service) rents you the raw building blocks like servers and storage; you manage the rest. PaaS (Platform as a Service) gives you a ready platform to run your code without worrying about servers.",
          "SaaS (Software as a Service) is a finished app you just use, such as web email or online docs. Think of pizza night: IaaS is buying ingredients, PaaS is ordering a pizza base to top yourself, and SaaS is having it delivered ready to eat."
        ],
        points: [
          "IaaS: you manage most things on rented infrastructure.",
          "PaaS: you focus on your code, the platform handles the rest.",
          "SaaS: you simply use the finished software."
        ],
        quiz: {
          question: "Web-based email is an example of which model?",
          options: ["IaaS", "PaaS", "SaaS"],
          answer: 2,
          explanation: "SaaS delivers a complete application you use through a browser or app."
        }
      },
      {
        id: "cld-3",
        title: "Regions and Availability Zones",
        description: "Why cloud providers have data centres worldwide and how that keeps apps online.",
        level: "Beginner",
        minutes: 9,
        content: [
          "Cloud providers run data centres around the world. A region is a geographic area, and inside it are several availability zones: separate locations with their own power and networking.",
          "Choosing a region close to your users makes your app faster, and sometimes laws require data to stay in a certain country. Spreading an app across multiple zones means that if one location has a problem, the others keep it running."
        ],
        points: [
          "A region is a geographic area; zones are separate sites inside it.",
          "Pick regions close to users and compliant with local rules.",
          "Using multiple zones improves reliability."
        ],
        quiz: {
          question: "Why run an app across multiple availability zones?",
          options: ["It makes the app stay online if one zone fails", "It makes the app free", "It removes the need for security"],
          answer: 0,
          explanation: "Zones fail independently, so spreading across them protects you from a single point of failure."
        }
      },
      {
        id: "cld-4",
        title: "Storage and Databases",
        description: "Object storage, file storage and databases: choosing the right place for your data.",
        level: "Beginner",
        minutes: 12,
        content: [
          "Different data needs different homes. Object storage is great for files like photos, videos and backups: you store them as objects and fetch them by name. File storage works like a shared drive, and block storage acts like a hard disk attached to a server.",
          "When data has structure and needs to be searched or updated quickly, such as customer records or orders, use a database. Relational databases organise data into tables, while other types suit flexible or very large datasets."
        ],
        points: [
          "Object storage suits files, media and backups.",
          "Databases suit structured data you query and update.",
          "Match the storage type to how the data is used."
        ],
        quiz: {
          question: "Where would you usually store photos for a website?",
          options: ["Object storage", "A spreadsheet", "A printer queue"],
          answer: 0,
          explanation: "Object storage is cheap, scalable and designed for files such as images and videos."
        }
      },
      {
        id: "cld-5",
        title: "Cloud Security and Costs",
        description: "The shared responsibility model and simple habits that prevent surprise bills.",
        level: "Intermediate",
        minutes: 11,
        content: [
          "Cloud security is a shared responsibility. The provider secures the underlying data centres and hardware, while you are responsible for what you put in the cloud: who can access it, how it's configured and how it's protected.",
          "Costs can creep up if resources are left running. Set a budget with alerts, tag resources so you know what they're for, and switch off or delete anything you no longer need. Use the least access necessary for every person and service."
        ],
        points: [
          "Provider secures the cloud; you secure what you put in it.",
          "Give people and services only the access they need.",
          "Budgets, alerts and clean-up prevent surprise bills."
        ],
        quiz: {
          question: "Who is responsible for setting correct access permissions on your cloud data?",
          options: ["Only the cloud provider", "You, the customer", "Nobody"],
          answer: 1,
          explanation: "Under shared responsibility, customers control who can access their own data and configurations."
        }
      },
      {
        id: "cld-6",
        title: "Deploying Your First Site",
        description: "Publish a website with a hosting service, step by step.",
        level: "Intermediate",
        minutes: 14,
        content: [
          "Deploying means taking a website from your computer and putting it on servers so everyone can visit it. For a simple site made of HTML, CSS and JavaScript files, that means uploading the files to a hosting service.",
          "Modern hosting services can do this for you: you connect your project or upload it, they publish it and give you a public URL. Many also add a content delivery network (CDN) that serves your site quickly from locations around the world."
        ],
        points: [
          "Deploying publishes your site on a server others can reach.",
          "Static sites only need their files uploaded.",
          "A CDN delivers your site quickly to visitors worldwide."
        ],
        quiz: {
          question: "What do you usually get after deploying a site to a hosting service?",
          options: ["A public URL", "A new laptop", "A free domain forever"],
          answer: 0,
          explanation: "Hosting services publish your site and give you a public web address you can share."
        }
      }
    ]
  }
];
