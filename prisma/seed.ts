import { PrismaClient, QuestionType, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

interface SeedLesson {
  slug: string;
  interactiveType: string | null;
  xpReward: number;
  estimatedMins: number;
  bn: {
    title: string;
    objectives: string[];
    simpleExplanation: string;
    visualExplanation: string;
    realWorldExample: string;
    stepByStepDemo: string[];
    summary: string;
    knowledgeCheck: {
      question: string;
      options: string[];
      answerIndex: number;
      explanation: string;
    };
  };
  en: {
    title: string;
    objectives: string[];
    simpleExplanation: string;
    visualExplanation: string;
    realWorldExample: string;
    stepByStepDemo: string[];
    summary: string;
    knowledgeCheck: {
      question: string;
      options: string[];
      answerIndex: number;
      explanation: string;
    };
  };
}

interface SeedCourse {
  levelNumber: number;
  slug: string;
  titleBn: string;
  titleEn: string;
  descBn: string;
  descEn: string;
  badgeIcon: string;
  xpReward: number;
  lessons: SeedLesson[];
}

const COURSES: SeedCourse[] = [
  {
    levelNumber: 0,
    slug: "level-00-absolute-basics",
    titleBn: "লেভেল ০০: একদম শূন্য থেকে শুরু (Bit ও ঠিকানা কী?) — [ঐচ্ছিক / Skip করা যাবে]",
    titleEn: "Level 00: Absolute Zero Basics (What is a Bit & Address?) — [Optional]",
    descBn: "যারা আগে কখনো IP বা Bit-এর নাম শোনেননি, তাদের জন্য একদম সহজ গল্প ও লাইট-সুইচ খেলা। আগে থেকেই জানা থাকলে সরাসরি Level 01-এ চলে যেতে পারেন।",
    descEn: "Super simple starter games for complete beginners who have never heard of Bits or IP addresses. Skip directly to Level 01 if you already know these.",
    badgeIcon: "sparkles",
    xpReward: 50,
    lessons: [
      {
        slug: "l0-what-is-bit-and-address",
        interactiveType: "zero-basics",
        xpReward: 20,
        estimatedMins: 5,
        bn: {
          title: "কম্পিউটার কী বোঝে? সুইচ (0/1), Bit আর বাড়ির ঠিকানা (IP)",
          objectives: [
            "Bit (0 ও 1) আসলে কী তা লাইটের সুইচ দিয়ে বোঝা",
            "৮টি Bit মিলে ১টি Byte হয় তা জানা",
            "চিঠি পাঠানোর ঠিকানা আর IP Address-এর সম্পর্ক বোঝা",
          ],
          simpleExplanation:
            "একদম সহজ করে ভাবুন: ঘরে ঢুকে আপনি লাইটের সুইচ অন করলে আলো জ্বলে (1), আর অফ করলে নিভে যায় (0)। কম্পিউটারের ভেতরে এমন কোটি কোটি ছোট সুইচ আছে—প্রতিটি সুইচকে বলে ১টি Bit। আর কাউকে চিঠি পাঠাতে যেমন বাড়ির ঠিকানা লাগে, তেমনি একটি কম্পিউটার থেকে আরেকটিতে মেসেজ পাঠাতে যে ডিজিটাল ঠিকানা লাগে, তাকেই বলে IP Address!",
          visualExplanation:
            "নিচের 'একদম সহজ খেলা' বক্সে ১ নম্বর ট্যাবে লাইটের সুইচ অন-অফ করে দেখুন এবং ২ নম্বর ট্যাবে রহিমের পিসি থেকে করিমের পিসিতে মেসেজ পাঠান!",
          realWorldExample:
            "আপনার মোবাইল ফোনে কল করতে যেমন ১১ ডিজিটের মোবাইল নাম্বার লাগে, ইন্টারনেটে প্রতিটি ডিভাইসকে চেনার জন্য তেমনি একটি IP নাম্বার থাকে।",
          stepByStepDemo: [
            "১ম খেলায় সুইচ ON করে 1 এবং OFF করে 0 তৈরি করুন।",
            "২য় খেলায় করিমের ঠিকানা (10.0.0.2) লিখে মেসেজ পাঠান।",
            "জানা থাকলে উপরের Skip বাটনে ক্লিক করে পরের ধাপে চলে যেতে পারেন।",
          ],
          summary: "Bit মানে 0 বা 1 (অফ/অন সুইচ), আর IP Address মানে হলো নেটওয়ার্কে প্রতিটি ডিভাইসের ইউনিক ঠিকানা।",
          knowledgeCheck: {
            question: "কম্পিউটারের ভাষায় ১টি সুইচ ON (1) বা OFF (0) অবস্থাকে কী বলে?",
            options: ["1 Bit", "1 Router", "1 Cable", "1 Website"],
            answerIndex: 0,
            explanation: "একটি 0 বা 1 সিগন্যালকে কম্পিউটারের ভাষায় 1 Bit বলে।",
          },
        },
        en: {
          title: "What Does a Computer Understand? Switches (0/1), Bits & Addresses",
          objectives: [
            "Understand a Bit (0 or 1) using a simple light switch",
            "Learn that 8 Bits make 1 Byte",
            "Connect postal house addresses to IP Addresses",
          ],
          simpleExplanation:
            "Think of a light switch in your room: ON means 1, OFF means 0. Inside a computer are billions of tiny switches—each switch is 1 Bit. Just like sending a letter needs a house address, sending data between computers needs an IP Address!",
          visualExplanation:
            "Try Game 1 (Light Switch) and Game 2 (Address Game) below—or click Skip above if you already know the basics!",
          realWorldExample:
            "Just like you need a phone number to call a friend, every device on a network uses an IP number to receive messages.",
          stepByStepDemo: [
            "Toggle the light switch to see 0 (OFF) and 1 (ON).",
            "Enter 10.0.0.2 to deliver a message to Karim's computer.",
          ],
          summary: "A Bit is a single 0 or 1 switch; an IP Address is a device's unique network address.",
          knowledgeCheck: {
            question: "What do we call a single ON (1) or OFF (0) switch in computing?",
            options: ["1 Bit", "1 Router", "1 Cable", "1 Website"],
            answerIndex: 0,
            explanation: "A single 0 or 1 binary digit is called a Bit.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 1,
    slug: "level-01-networking-fundamentals",
    titleBn: "লেভেল ০১: নেটওয়ার্কিং ফান্ডামেন্টালস",
    titleEn: "Level 01: Networking Fundamentals",
    descBn: "একদম শুরু থেকে জানুন Computer Network, Internet, IP Address, Router, Switch, Gateway ও MAC Address কী।",
    descEn: "Learn Computer Networks, Internet, IP Address, Router, Switch, Gateway, and MAC Address from scratch.",
    badgeIcon: "compass",
    xpReward: 100,
    lessons: [
      {
        slug: "l1-what-is-network-and-ip",
        interactiveType: "network-home",
        xpReward: 30,
        estimatedMins: 8,
        bn: {
          title: "কম্পিউটার নেটওয়ার্ক, ইন্টারনেট ও IP Address কী?",
          objectives: [
            "Computer Network ও Internet-এর পার্থক্য বোঝা",
            "IP Address কেন প্রতিটি ডিভাইসের ডিজিটাল ঠিকানা",
            "Client, Server, Router, Switch এবং Gateway চেনা",
          ],
          simpleExplanation:
            "যখন দুটি বা তার বেশি কম্পিউটার একে অপরের সাথে তথ্য আদান-প্রদান করার জন্য যুক্ত হয়, তাকে Computer Network বলে। আর সারা বিশ্বের লক্ষ লক্ষ নেটওয়ার্ক যখন একসাথে যুক্ত হয়, তখন তাকে Internet বলে। চিঠি পাঠাতে যেমন বাড়ির ঠিকানা লাগে, তেমনি নেটওয়ার্কে ডাটা পাঠাতে প্রতিটি ডিভাইসের একটি ডিজিটাল ঠিকানা লাগে—যাকে IP Address বলে।",
          visualExplanation:
            "নিচের ইন্টারেক্টিভ হোম নেটওয়ার্ক ডায়াগ্রামে দেখুন কীভাবে Laptop ও NAS একটি Router (Gateway)-এর মাধ্যমে Internet-এর সাথে যুক্ত থাকে এবং ডাটা প্যাকেট চলাচল করে।",
          realWorldExample:
            "আপনার ফোনটি একটি Client। আপনি যখন কোনো ওয়েবসাইট ভিজিট করেন, তখন আপনার বাসার Router (Gateway) আপনার রিকোয়েস্টটি আপনার ISP-র মাধ্যমে ওয়েবসাইটের Server-এ পৌঁছে দেয়।",
          stepByStepDemo: [
            "Laptop (Client) একটি ডাটা প্যাকেট তৈরি করে।",
            "Switch লোকাল ডিভাইসগুলোর MAC Address দেখে প্যাকেট ফরওয়ার্ড করে।",
            "Router (Gateway) প্যাকেটটি লোকাল নেটওয়ার্ক থেকে বের করে ISP-র দিকে পাঠায়।",
          ],
          summary: "IP Address হলো নেটওয়ার্কে ডিভাইসের লজিক্যাল ঠিকানা, আর MAC Address হলো হার্ডওয়্যারের স্থায়ী পরিচয়।",
          knowledgeCheck: {
            question: "লোকাল নেটওয়ার্ক থেকে ডাটা বাইরের ইন্টারনেটে পাঠানোর দরজা হিসেবে কোনটি কাজ করে?",
            options: ["MAC Address", "Default Gateway (Router)", "Printer", "USB Hub"],
            answerIndex: 1,
            explanation: "Default Gateway (Router) হলো সেই গেট যা লোকাল নেটওয়ার্ককে বাইরের ইন্টারনেটের সাথে যুক্ত করে।",
          },
        },
        en: {
          title: "What is a Computer Network, Internet & IP Address?",
          objectives: [
            "Understand Computer Network vs the Internet",
            "Learn why an IP Address acts as a digital postal address",
            "Identify Client, Server, Router, Switch, and Gateway",
          ],
          simpleExplanation:
            "When two or more computers connect to share data, they form a Computer Network. The Internet is a global network of interconnected networks. Just like a house needs a postal address, every networked device needs an IP Address to send and receive packets.",
          visualExplanation:
            "Use the interactive Home Network Simulator below to watch how a Laptop and NAS connect through a Router (Gateway) to reach the Internet.",
          realWorldExample:
            "Your phone acts as a Client. When you open a website, your Home Router (Gateway) forwards your request through your ISP to the remote Web Server.",
          stepByStepDemo: [
            "The Client builds a data packet.",
            "A Switch forwards frames inside the local LAN using MAC addresses.",
            "The Router (Gateway) routes packets between your LAN and the Internet.",
          ],
          summary: "IP Addresses provide logical network addressing, while MAC Addresses identify physical hardware interfaces.",
          knowledgeCheck: {
            question: "Which device acts as the exit door from your local network to the Internet?",
            options: ["MAC Address", "Default Gateway (Router)", "Printer", "USB Hub"],
            answerIndex: 1,
            explanation: "A Default Gateway (Router) routes traffic from your local LAN out to external networks.",
          },
        },
      },
      {
        slug: "l1-packet-journey-devices",
        interactiveType: "packet-journey",
        xpReward: 35,
        estimatedMins: 10,
        bn: {
          title: "Router, Switch, MAC Address ও ডাটা প্যাকেটের লাইভ যাত্রা",
          objectives: [
            "Switch (MAC Address) বনাম Router (IP Address)-এর কাজ",
            "একটি ডাটা প্যাকেট ল্যাপটপ থেকে ওয়েব সার্ভারে কীভাবে পৌঁছায়",
            "Public Network ও Private Network-এর বাস্তব পার্থক্য",
          ],
          simpleExplanation:
            "অনেকে Switch আর Router-কে এক মনে করেন, কিন্তু এদের কাজ সম্পূর্ণ আলাদা! আপনার বাসা বা অফিসের ভেতরের ডিভাইসগুলোকে (MAC Address দেখে) যুক্ত করে Switch। আর এক নেটওয়ার্ক থেকে আরেক নেটওয়ার্কে (IP Address দেখে) ডাটা পার করে দেয় Router। প্রতিবার যখন আপনি কোনো ওয়েবসাইট ভিজিট করেন, ডাটাগুলো ছোট ছোট Packet হয়ে ধাপে ধাপে Switch → Router → ISP → Server-এ যায়।",
          visualExplanation:
            "নিচের 'প্যাকেট যাত্রা অ্যানিমেশন'-এ Play বাটনে ক্লিক করে প্রতিটি ধাপে IP Header এবং MAC Header কীভাবে বদলায় তা সরাসরি দেখুন!",
          realWorldExample:
            "MAC Address হলো আপনার গাড়ির চেসিস নম্বর (স্থায়ী হার্ডওয়্যার আইডি), আর IP Address হলো গাড়ির বর্তমান লোকেশন বা রাস্তার ঠিকানা (নেটওয়ার্ক বদলালে বদলায়)।",
          stepByStepDemo: [
            "Play চেপে দেখুন ল্যাপটপ কীভাবে প্যাকেট তৈরি করে।",
            "Step ৩-এ দেখুন Router কীভাবে প্রাইভেট IP বদলে পাবলিক IP করে দিচ্ছে।",
            "0.5x বাটনে ক্লিক করে স্লো-মোশনে ধাপগুলো পর্যবেক্ষণ করুন।",
          ],
          summary: "Switch চলে MAC Address দিয়ে (লোকাল), আর Router চলে IP Address দিয়ে (ইন্টারনেট)।",
          knowledgeCheck: {
            question: "নিচের কোন ডিভাইসটি MAC Address দেখে লোকাল নেটওয়ার্কে ফ্রেম ফরওয়ার্ড করে?",
            options: ["Switch", "DNS Server", "Monitor", "Modem Cable"],
            answerIndex: 0,
            explanation: "Switch Layer 2-তে MAC Address দেখে লোকাল ডিভাইসগুলোর মধ্যে ডাটা আদান-প্রদান করে।",
          },
        },
        en: {
          title: "Router, Switch, MAC Address & Live Packet Journey",
          objectives: [
            "Contrast Switch (MAC Address) vs Router (IP Address)",
            "Trace a live packet from Client to Web Server",
            "Understand Public vs Private networks in action",
          ],
          simpleExplanation:
            "A Switch connects devices inside the same local network using hardware MAC Addresses (Layer 2). A Router connects different networks together using IP Addresses (Layer 3). Every click travels in small packets hop by hop!",
          visualExplanation:
            "Press Play in the Packet Journey Animator below (or step through slowly at 0.5x) to watch Layer 2 MAC and Layer 3 IP headers at every hop.",
          realWorldExample:
            "A MAC address is like a permanent hardware serial number, while an IP address changes based on which network you are currently connected to.",
          stepByStepDemo: [
            "Click Play to animate the full 5-hop packet journey.",
            "Click any node to inspect its IP and MAC headers.",
          ],
          summary: "Switches forward locally by MAC address; Routers forward across networks by IP address.",
          knowledgeCheck: {
            question: "Which device forwards frames inside a local LAN using MAC addresses?",
            options: ["Switch", "DNS Server", "Monitor", "USB Hub"],
            answerIndex: 0,
            explanation: "A Layer 2 Switch uses MAC addresses to forward frames inside a local LAN.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 2,
    slug: "level-02-ipv4-fundamentals",
    titleBn: "লেভেল ০২: IPv4 ফান্ডামেন্টালস ও বাইনারি গেম",
    titleEn: "Level 02: IPv4 Fundamentals & Binary",
    descBn: "32-bit Addressing, 4 Octets, Binary-Decimal Conversion, Public vs Private IPv4, Loopback, APIPA, DHCP এবং NAT শিখুন।",
    descEn: "Master 32-bit addressing, octets, binary conversion, Public vs Private IPv4, Loopback, APIPA, DHCP, and NAT.",
    badgeIcon: "cpu",
    xpReward: 120,
    lessons: [
      {
        slug: "l2-ipv4-binary-octets",
        interactiveType: "bit-flipper",
        xpReward: 35,
        estimatedMins: 10,
        bn: {
          title: "IPv4 স্ট্রাকচার: ৩২-বিট, ৪টি অক্টেট ও বাইনারি গেম",
          objectives: [
            "IPv4 কেন 32-bit-এর হয় তা জানা",
            "৪টি Octet (প্রতিটি 8-bit) কীভাবে 0–255 সংখ্যা তৈরি করে",
            "খেলতে খেলতে Binary থেকে Decimal রূপান্তর করা",
          ],
          simpleExplanation:
            "IPv4 অ্যাড্রেস মোট 32-bit লম্বা, যা ৪টি ভাগে বিভক্ত। প্রতিটি ভাগকে Octet বলে এবং প্রতি অক্টেটে 8-bit থাকে। কম্পিউটার শুধু 0 এবং 1 বোঝে, তাই মানুষ সহজে পড়ার জন্য প্রতিটি 8-bit-কে 0 থেকে 255-এর মধ্যে একটি Decimal সংখ্যায় লিখে (যেমন: 192.0.2.45)।",
          visualExplanation:
            "নিচের Bit-Flipper গেমে ৮টি সুইচ অন-অফ করে দেখুন কীভাবে 128, 64, 32, 16, 8, 4, 2, 1 যোগ হয়ে যেকোনো সংখ্যা তৈরি হয়!",
          realWorldExample:
            "192 সংখ্যাটি তৈরি করতে প্রথম দুটি বিট (128 + 64 = 192) অন (1) করতে হয়, বাকি ৬টি বিট অফ (0) থাকে—অর্থাৎ 11000000।",
          stepByStepDemo: [
            "ডান থেকে বামে প্রতিটি বিটের মান দ্বিগুণ হয়: 1, 2, 4, 8, 16, 32, 64, 128।",
            "যে বিটগুলো 1 থাকে, তাদের মান যোগ করলেই Decimal সংখ্যা পাওয়া যায়।",
            "সব ৮টি বিট 1 হলে সর্বোচ্চ মান হয় 255।",
          ],
          summary: "IPv4 হলো 4টি 8-bit Octet-এর সমষ্টি (মোট 32-bit)।",
          knowledgeCheck: {
            question: "একটি IPv4 Octet-এ সর্বোচ্চ কত Decimal মান হতে পারে?",
            options: ["128", "255", "256", "512"],
            answerIndex: 1,
            explanation: "8-bit-এর সব বিট (11111111) অন হলে 128+64+32+16+8+4+2+1 = 255 হয়।",
          },
        },
        en: {
          title: "IPv4 Structure: 32-Bit, 4 Octets & Binary Game",
          objectives: [
            "Understand why IPv4 is 32 bits long",
            "See how 4 Octets (8 bits each) form numbers from 0 to 255",
            "Convert Binary to Decimal interactively",
          ],
          simpleExplanation:
            "An IPv4 address is 32 bits long, divided into 4 groups of 8 bits called Octets. Computers store them in binary (0s and 1s), while humans write each octet in decimal from 0 to 255 (e.g., 192.0.2.45).",
          visualExplanation:
            "Play the Bit-Flipper game below! Toggle the 8 bit switches (128, 64, 32, 16, 8, 4, 2, 1) to match the target decimal.",
          realWorldExample:
            "To build 192, turn on 128 and 64 (128 + 64 = 192) and leave the rest 0: 11000000.",
          stepByStepDemo: [
            "Bit weights double from right to left: 1, 2, 4, 8, 16, 32, 64, 128.",
            "Add the weights of bits set to 1.",
            "All eight bits set to 1 equals 255.",
          ],
          summary: "IPv4 uses four 8-bit octets totaling 32 bits.",
          knowledgeCheck: {
            question: "What is the maximum decimal value of a single IPv4 octet?",
            options: ["128", "255", "256", "512"],
            answerIndex: 1,
            explanation: "With all 8 bits on (11111111), the sum is 255.",
          },
        },
      },
      {
        slug: "l2-public-private-dhcp-nat",
        interactiveType: "ipv4-inspector",
        xpReward: 35,
        estimatedMins: 10,
        bn: {
          title: "Public vs Private IPv4, Loopback, APIPA, DHCP ও NAT",
          objectives: [
            "Public IPv4 ও Private IPv4 (RFC 1918) আলাদা করা",
            "Loopback (127.0.0.1) এবং APIPA (169.254.x.x) চেনা",
            "ঐতিহাসিক Class A/B/C বনাম আধুনিক CIDR বোঝা",
          ],
          simpleExplanation:
            "সারা বিশ্বে সরাসরি ব্যবহারের জন্য Public IPv4 লাগে, আর বাসা বা অফিসের ভেতরে ব্যবহারের জন্য Private IPv4 (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) ব্যবহার হয়। NAT (Network Address Translation) আপনার প্রাইভেট IP-কে পাবলিক IP-তে রূপান্তর করে ইন্টারনেটে পাঠায়।",
          visualExplanation:
            "নিচের IPv4 Live Inspector-এ যেকোনো IP লিখে দেখুন সেটি Private, Public, Loopback, APIPA নাকি RFC 5737 Documentation IP!",
          realWorldExample:
            "যখন আপনার কম্পিউটার DHCP সার্ভার থেকে IP পায় না, তখন Windows/macOS নিজে থেকেই 169.254.x.x (APIPA) বসিয়ে নেয়।",
          stepByStepDemo: [
            "প্রিসেট বাটনে ক্লিক করে Private, Loopback ও Documentation IP পরীক্ষা করুন।",
            "CIDR স্লাইডার সরিয়ে Network ও Broadcast অ্যাড্রেস পরিবর্তন দেখুন।",
          ],
          summary: "Classful A/B/C এখন ঐতিহাসিক ধারণা; আধুনিক নেটওয়ার্ক CIDR-এ চলে।",
          knowledgeCheck: {
            question: "নিচের কোনটি RFC 1918 Private IPv4 রেঞ্জ?",
            options: ["192.0.2.0/24", "192.168.1.0/24", "169.254.0.0/16", "127.0.0.0/8"],
            answerIndex: 1,
            explanation: "192.168.0.0/16 হলো RFC 1918 Private IPv4 রেঞ্জ; 192.0.2.0/24 ডকুমেন্টেশনের জন্য সংরক্ষিত।",
          },
        },
        en: {
          title: "Public vs Private IPv4, Loopback, APIPA, DHCP & NAT",
          objectives: [
            "Distinguish Public IPv4 from RFC 1918 Private IPv4",
            "Identify Loopback (127.0.0.1) and APIPA (169.254.x.x)",
            "Understand historical Class A/B/C vs modern CIDR",
          ],
          simpleExplanation:
            "Public IPv4 addresses are globally routable on the Internet, while Private IPv4 ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) are used inside LANs. NAT translates private addresses to a public IP at the router.",
          visualExplanation:
            "Type any IPv4 address into the Live Inspector below to check its scope, binary representation, netmask, and usable host range.",
          realWorldExample:
            "If DHCP fails, your OS assigns an APIPA address from 169.254.0.0/16. Example docs use RFC 5737 ranges like 192.0.2.0/24.",
          stepByStepDemo: [
            "Click presets to inspect Private, Loopback, APIPA, and RFC 5737 ranges.",
            "Slide the CIDR prefix to see Network and Broadcast boundaries update.",
          ],
          summary: "Classful A/B/C addressing is historical; modern networks use CIDR.",
          knowledgeCheck: {
            question: "Which range is an RFC 1918 Private IPv4 network?",
            options: ["192.0.2.0/24", "192.168.1.0/24", "169.254.0.0/16", "127.0.0.0/8"],
            answerIndex: 1,
            explanation: "192.168.0.0/16 is RFC 1918 Private; 192.0.2.0/24 is reserved for documentation.",
          },
        },
      },
      {
        slug: "l2-dhcp-nat-pat-gateway",
        interactiveType: "nat-pat",
        xpReward: 40,
        estimatedMins: 10,
        bn: {
          title: "DHCP, Static vs Dynamic IP এবং NAT ও PAT-এর জাদু",
          objectives: [
            "DHCP কীভাবে স্বয়ংক্রিয়ভাবে IP, Subnet Mask ও Gateway দেয়",
            "Static IP বনাম Dynamic IP কখন ব্যবহার করবেন",
            "NAT ও PAT কীভাবে ১টি Public IP-কে ১০০টি ডিভাইসে ভাগ করে দেয়",
          ],
          simpleExplanation:
            "আপনার ফোনে Wi-Fi কানেক্ট করার সাথে সাথে যে IP বসে যায়, তা দেয় DHCP সার্ভার (Dynamic IP)। অন্যদিকে ওয়েব সার্ভারে সবসময় একই ঠিকানা দরকার হয়, তাই সেখানে Static IP বসাতে হয়। আর বাসায় আপনার রাউটারে থাকে মাত্র ১টি Public IP—তাহলে ল্যাপটপ, ফোন ও টিভি সব একসাথে ইন্টারনেট চালায় কীভাবে? উত্তর হলো NAT এবং PAT! রাউটার প্রতিটি ডিভাইসের Private IP ও আলাদা Port নম্বর মনে রেখে Public IP দিয়ে ইন্টারনেটে পাঠায়।",
          visualExplanation:
            "নিচের 'DHCP + NAT & PAT' ল্যাবে ১ নম্বর বাটনে ক্লিক করে আগে ডিভাইসগুলোকে IP দিন, তারপর 'বাইরে পাঠাও' ক্লিক করে দেখুন Router NAT Table কীভাবে কাজ করে!",
          realWorldExample:
            "একটি বড় অফিস থেকে ৫০ জন মানুষ একই Public IP (203.0.113.5) দিয়ে গুগল চালাচ্ছে, কিন্তু সবার আলাদা Port নম্বর (60001, 60002...) থাকার কারণে রাউটার কার ডাটা কার কাছে ফেরত আসবে তা চিনে নেয়।",
          stepByStepDemo: [
            "১. 'DHCP থেকে IP নাও' বাটনে ক্লিক করুন।",
            "২. Laptop এবং Smartphone-এর পাশে 'বাইরে পাঠাও' ক্লিক করে NAT টেবিল দেখুন।",
          ],
          summary: "DHCP অটোমেটিক IP দেয়, আর NAT/PAT প্রাইভেট IP-কে পাবলিক IP-তে অনুবাদ করে।",
          knowledgeCheck: {
            question: "একই Public IP-র সাথে আলাদা Port নম্বর যুক্ত করে একাধিক প্রাইভেট ডিভাইসকে ইন্টারনেট দেয় কোন প্রযুক্তি?",
            options: ["APIPA", "PAT (Port Address Translation)", "Loopback", "MAC Filtering"],
            answerIndex: 1,
            explanation: "PAT (Port Address Translation) প্রতিটি ডিভাইসকে আলাদা সোর্স পোর্ট দিয়ে ১টি Public IP শেয়ার করতে সাহায্য করে।",
          },
        },
        en: {
          title: "DHCP, Static vs Dynamic IP & How NAT/PAT Works",
          objectives: [
            "See how DHCP automatically leases IPs, masks, and gateways",
            "Know when to use Static vs Dynamic IP",
            "Understand how NAT and PAT share 1 Public IP across many devices",
          ],
          simpleExplanation:
            "DHCP automatically hands out Dynamic IPs to phones and laptops, while servers use Static IPs so their address never changes. NAT and PAT allow dozens of Private IPv4 devices behind your router to share a single Public IPv4 address using unique port numbers.",
          visualExplanation:
            "Click 'Assign DHCP IPs' in the lab below, then click 'Send Out' on multiple devices to watch the Router NAT/PAT table map Private IP:Port to Public IP:Port!",
          realWorldExample:
            "Fifty employees in an office can browse the web simultaneously through one Public IP (203.0.113.5) because the router tracks each session by unique translated ports.",
          stepByStepDemo: [
            "Click Assign DHCP IPs.",
            "Click Send Out on Laptop and Smartphone to inspect the NAT table.",
          ],
          summary: "DHCP automates IP configuration; NAT/PAT maps private IP:port pairs onto a public IP.",
          knowledgeCheck: {
            question: "Which mechanism maps multiple private IPs onto one public IP using unique port numbers?",
            options: ["APIPA", "PAT (Port Address Translation)", "Loopback", "MAC Filtering"],
            answerIndex: 1,
            explanation: "PAT translates both the IP address and port number so many LAN devices share one public IP.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 3,
    slug: "level-03-ipv4-subnetting",
    titleBn: "লেভেল ০৩: IPv4 সাবনেটিং মাস্টারি",
    titleEn: "Level 03: IPv4 Subnetting Mastery",
    descBn: "Subnetting, CIDR (/8 থেকে /30), VLSM, Supernetting ও Route Aggregation শিখুন পাজল গেমের মাধ্যমে।",
    descEn: "Master Subnetting, CIDR (/8 to /30), VLSM, Supernetting, and Route Aggregation via interactive puzzles.",
    badgeIcon: "scissors",
    xpReward: 150,
    lessons: [
      {
        slug: "l3-subnetting-vlsm-mastery",
        interactiveType: "subnet-slicer",
        xpReward: 40,
        estimatedMins: 12,
        bn: {
          title: "Subnetting ও VLSM: বড় ব্লককে স্লাইস করার কৌশল",
          objectives: [
            "কেন Subnetting প্রয়োজন এবং কীভাবে IP অপচয় রোধ হয়",
            "Network Bits ও Host Bits-এর হিসাব",
            "/24 থেকে /30 সাবনেট ভাগ করা ও VLSM",
          ],
          simpleExplanation:
            "Subnetting মানে হলো একটি বড় IP নেটওয়ার্ককে ছোট ছোট ভাগে ভাগ করা—যেমন একটি বড় কেককে প্রয়োজন অনুযায়ী টুকরো করা। এর ফলে নিরাপত্তা বাড়ে, Broadcast ট্র্যাফিক কমে এবং IP অপচয় হয় না।",
          visualExplanation:
            "নিচের Subnet Slicer সিমুলেটরে স্লাইডার ঘুরিয়ে দেখুন কীভাবে 192.0.2.0/24 ব্লকটি ২, ৪ বা ৮টি ছোট সাবনেটে ভাগ হয়ে যায়। পাজল চ্যালেঞ্জটিও খেলুন!",
          realWorldExample:
            "একটি অফিসে ৬০টি কম্পিউটারের জন্য /24 (২৫৪টি IP) না দিয়ে /26 (৬২টি Usable Host) দিলে বাকি ১৮০+ IP অন্য কাজে ব্যবহার করা যায়।",
          stepByStepDemo: [
            "Base network 192.0.2.0/24 সিলেক্ট করুন।",
            "Slice Prefix স্লাইডার /26-এ নিয়ে দেখুন ৪টি সাবনেট তৈরি হয়েছে।",
            "Puzzle Challenge বাটনে ক্লিক করে মিশনটি সমাধান করুন।",
          ],
          summary: "Usable Hosts = 2^(32 - prefix) - 2 (Network ও Broadcast বাদে)।",
          knowledgeCheck: {
            question: "একটি /26 IPv4 সাবনেটে কয়টি Usable Host IP পাওয়া যায়?",
            options: ["30", "62", "64", "126"],
            answerIndex: 1,
            explanation: "32 - 26 = 6 host bits → 2^6 = 64 মোট অ্যাড্রেস, যার মধ্যে ২টি (Network ও Broadcast) বাদ দিলে 62টি Usable।",
          },
        },
        en: {
          title: "Subnetting & VLSM: Slicing Networks Cleanly",
          objectives: [
            "Understand why subnetting prevents IP waste and limits broadcast domains",
            "Calculate Network Bits vs Host Bits",
            "Divide /24 into /25 through /30 subnets",
          ],
          simpleExplanation:
            "Subnetting divides a large IP block into smaller logical sub-networks—like slicing a pizza based on how many people are at each table. VLSM lets you size each subnet to its exact need.",
          visualExplanation:
            "Use the Subnet Slicer Simulator below to split 192.0.2.0/24 visually and solve the Puzzle Challenge!",
          realWorldExample:
            "An office with 60 PCs needs a /26 (62 usable hosts) instead of wasting a full /24 (254 hosts).",
          stepByStepDemo: [
            "Start with 192.0.2.0/24.",
            "Slide to /26 to see 4 equal subnets with 62 usable hosts each.",
            "Click Play Puzzle Challenge to earn bonus XP.",
          ],
          summary: "Usable Hosts = 2^(32 - prefix) - 2 (excluding Network and Broadcast).",
          knowledgeCheck: {
            question: "How many usable host addresses are in a /26 IPv4 subnet?",
            options: ["30", "62", "64", "126"],
            answerIndex: 1,
            explanation: "2^(32-26) - 2 = 64 - 2 = 62 usable hosts.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 4,
    slug: "level-04-ipv6-fundamentals",
    titleBn: "লেভেল ০৪: IPv6 ফান্ডামেন্টালস ও প্রিফিক্স ল্যাব",
    titleEn: "Level 04: IPv6 Fundamentals & Prefix Lab",
    descBn: "128-bit Addressing, Hexadecimal, Compression/Expansion, /64 vs /118 vs /127 vs /128, SLAAC, DHCPv6 ও NDP।",
    descEn: "Master 128-bit addressing, hex notation, compression, /64 vs /118 vs /127 vs /128, SLAAC, DHCPv6, and NDP.",
    badgeIcon: "layers",
    xpReward: 160,
    lessons: [
      {
        slug: "l4-why-ipv6-hex-compression",
        interactiveType: "ipv6-compress",
        xpReward: 40,
        estimatedMins: 12,
        bn: {
          title: "কেন IPv6 এলো? Hexadecimal এবং :: (Compression) খেলা",
          objectives: [
            "IPv4 কেন শেষ হয়ে গেল এবং IPv6-এর কী সুবিধা",
            "Hexadecimal (0–9, A–F) দিয়ে ৮টি গ্রুপ লেখা",
            "শূন্য বাদ দিয়ে :: ব্যবহার করে IPv6 ছোট করার নিয়ম",
          ],
          simpleExplanation:
            "IPv4-এ ৩২-বিট থাকায় সর্বোচ্চ প্রায় ৪৩০ কোটি IP তৈরি করা যেত—যা পৃথিবীর সব ফোন, ল্যাপটপ ও IoT ডিভাইসের জন্য অনেক কম। তাই এসেছে 128-bit-এর IPv6! যেহেতু ১২৮-বিট অনেক বড়, তাই এটি Hexadecimal (0–9 ও a–f)-এ ৮টি গ্রুপে লেখা হয়। আর বড় অ্যাড্রেস ছোট করতে পরপর থাকা 0000 গ্রুপগুলোকে :: দিয়ে সংক্ষেপে লেখা যায়।",
          visualExplanation:
            "নিচের IPv6 Compression গেমে যেকোনো অ্যাড্রেস লিখে দেখুন এবং চ্যালেঞ্জটি সমাধান করে +25 XP জিতুন!",
          realWorldExample:
            "2001:0db8:0000:0000:0000:0000:0000:0001 কে সংক্ষেপে লেখা হয় 2001:db8::1 (একটি অ্যাড্রেসে :: একবারই ব্যবহার করা যায়)।",
          stepByStepDemo: [
            "প্রতিটি গ্রুপের শুরুর অতিরিক্ত শূন্য (Leading zeros) মুছে ফেলুন।",
            "সবচেয়ে বড় পরপর শূন্য গ্রুপের বদলে :: বসান।",
          ],
          summary: "IPv6 হলো ১২৮-বিটের আধুনিক অ্যাড্রেসিং, যেখানে :: দিয়ে ধারাবাহিক শূন্য সংক্ষেপ করা যায়।",
          knowledgeCheck: {
            question: "একটি IPv6 অ্যাড্রেসে ডাবল কোলন (::) সর্বোচ্চ কতবার ব্যবহার করা যায়?",
            options: ["একবার (Once)", "দুইবার", "চারবার", "যতবার খুশি"],
            answerIndex: 0,
            explanation: "দ্ব্যর্থতা এড়াতে একটি IPv6 অ্যাড্রেসে :: কেবল একবারই ব্যবহার করা যায়।",
          },
        },
        en: {
          title: "Why IPv6? Hexadecimal Notation & :: Compression Game",
          objectives: [
            "Understand IPv4 exhaustion and why 128-bit IPv6 was created",
            "Read 8 hexadecimal groups (0–9, a–f)",
            "Master IPv6 zero compression (::) and expansion rules",
          ],
          simpleExplanation:
            "IPv4's 32 bits allow only ~4.3 billion addresses, which ran out globally. IPv6 uses 128 bits written as 8 colon-separated hexadecimal groups. To make them shorter, leading zeros are dropped and one consecutive run of all-zero groups can be replaced with ::.",
          visualExplanation:
            "Try live expansion/compression below and solve the compression puzzle to earn +25 XP!",
          realWorldExample:
            "2001:0db8:0000:0000:0000:0000:0000:0001 compresses cleanly to 2001:db8::1.",
          stepByStepDemo: [
            "Drop leading zeros from each 4-hex-digit group.",
            "Replace the longest consecutive run of zero groups with :: (only once per address).",
          ],
          summary: "IPv6 is 128-bit hexadecimal; :: may appear at most once per address.",
          knowledgeCheck: {
            question: "How many times can :: appear in a single valid IPv6 address?",
            options: ["At most once", "Twice", "Four times", "Unlimited"],
            answerIndex: 0,
            explanation: "Using :: more than once makes the number of missing zero groups ambiguous.",
          },
        },
      },
      {
        slug: "l4-ipv6-prefix-mastery",
        interactiveType: "ipv6-slider",
        xpReward: 45,
        estimatedMins: 15,
        bn: {
          title: "IPv6 128-bit স্ট্রাকচার এবং /64, /118, /127, /128-এর আসল পার্থক্য",
          objectives: [
            "IPv6 কেন 128-bit ও Hexadecimal-এ লেখা হয়",
            "2^(128 - prefix) সূত্র দিয়ে ক্যাপাসিটি হিসাব করা",
            "/64 LAN, /127 P2P, /128 Host ও /118 Routed Pool-এর সঠিক ব্যবহার",
          ],
          simpleExplanation:
            "IPv6 হলো একটি আধুনিক IP Addressing System, যেখানে প্রতিটি Address মোট 128-bit-এর হয়। এর ফলে IPv4-এর তুলনায় অকল্পনীয় বেশি IP Address তৈরি করা সম্ভব। IPv6-এ কোনো Class A/B/C নেই—সবই Prefix Length দিয়ে চলে।",
          visualExplanation:
            "নিচের IPv6 প্রিফিক্স স্লাইডারটি /1 থেকে /128 পর্যন্ত টেনে দেখুন। /118 দিলে 128 - 118 = 10 Host Bits হয় অর্থাৎ 2^10 = 1,024টি অ্যাড্রেস!",
          realWorldExample:
            "একটি সাধারণ LAN ও SLAAC-এর জন্য সবসময় /64 স্ট্যান্ডার্ড। দুটি রাউটারের Point-to-Point লিংকে /127 এবং একটি সার্ভারের সিঙ্গেল অ্যাড্রেসে /128 ব্যবহৃত হয়।",
          stepByStepDemo: [
            "প্রিসেট থেকে /64, /118, /127 এবং /128 ক্লিক করে পার্থক্য দেখুন।",
            "Expanded বনাম Compressed (::) ফরম্যাট লক্ষ্য করুন।",
          ],
          summary: "মোট অ্যাড্রেস সংখ্যা আর স্বয়ংক্রিয়ভাবে কনফিগার (SLAAC) হওয়া ডিভাইসের সংখ্যা এক নয়—SLAAC-এর জন্য /64 লাগে।",
          knowledgeCheck: {
            question: "সাধারণ LAN ও SLAAC অটো-কনফিগারেশনের জন্য কোন IPv6 প্রিফিক্স স্ট্যান্ডার্ড?",
            options: ["/128", "/118", "/64", "/32"],
            answerIndex: 2,
            explanation: "/64 হলো সাধারণ LAN এবং SLAAC-এর স্ট্যান্ডার্ড IPv6 সাবনেট সাইজ।",
          },
        },
        en: {
          title: "IPv6 128-Bit Structure & /64 vs /118 vs /127 vs /128",
          objectives: [
            "Understand 128-bit Hexadecimal IPv6 structure and :: compression",
            "Calculate capacity using 2^(128 - prefix length)",
            "Distinguish /64 LAN, /127 P2P, /128 Host, and /118 routed pools",
          ],
          simpleExplanation:
            "IPv6 uses a 128-bit addressing system written in 8 hexadecimal groups. Unlike legacy IPv4, IPv6 has no Class A/B/C/D/E system—everything uses prefix lengths.",
          visualExplanation:
            "Drag the IPv6 Prefix Slider from /1 to /128 below. Notice how /118 leaves 10 host bits (2^10 = 1,024 addresses), while /64 is the standard SLAAC LAN size.",
          realWorldExample:
            "Use /128 for a single host route, /127 for router point-to-point links, and /64 for ordinary LANs.",
          stepByStepDemo: [
            "Click /64, /118, /127, and /128 presets to compare use cases.",
            "Observe Expanded vs Compressed notation updates.",
          ],
          summary: "Prefix capacity is mathematical (2^(128-prefix)); SLAAC autoconfiguration conventionally requires /64.",
          knowledgeCheck: {
            question: "Which IPv6 prefix length is standard for ordinary LANs and SLAAC?",
            options: ["/128", "/118", "/64", "/32"],
            answerIndex: 2,
            explanation: "/64 is the conventional IPv6 subnet size for ordinary LANs and SLAAC.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 5,
    slug: "level-05-internet-infrastructure",
    titleBn: "লেভেল ০৫: গ্লোবাল IP ডিস্ট্রিবিউশন (IANA, RIR, APNIC)",
    titleEn: "Level 05: Internet Infrastructure & IP Distribution",
    descBn: "IP কোথা থেকে আসে? IANA, RIR (APNIC, ARIN, RIPE NCC, LACNIC, AFRINIC), LIR, ASN ও RDAP/WHOIS জানুন।",
    descEn: "Discover where IPs come from: IANA, RIRs (APNIC, ARIN, RIPE NCC, LACNIC, AFRINIC), LIR, ASN, and RDAP/WHOIS.",
    badgeIcon: "globe",
    xpReward: 130,
    lessons: [
      {
        slug: "l5-iana-rir-apnic",
        interactiveType: "network-global",
        xpReward: 35,
        estimatedMins: 10,
        bn: {
          title: "IANA → APNIC → ISP: IP অ্যাড্রেস ডিস্ট্রিবিউশন হায়ারার্কি",
          objectives: [
            "IANA এবং ৫টি Regional Internet Registry (RIR) সম্পর্কে জানা",
            "IP Resource Delegation বনাম Bandwidth Delivery-এর পার্থক্য",
            "ASN এবং RDAP/WHOIS-এর ভূমিকা",
          ],
          simpleExplanation:
            "বিশ্বে IP অ্যাড্রেস ও ASN নিয়ন্ত্রণ করে IANA। IANA এগুলো ভাগ করে দেয় ৫টি মহাদেশীয় সংস্থা (RIR)-কে—যেমন এশিয়া-প্যাসিফিক (বাংলাদেশসহ) অঞ্চলের জন্য APNIC। তবে সব ISP সরাসরি APNIC থেকে IP পায় না; অনেক লোকাল ISP বড় আপস্ট্রিম বা LIR-এর কাছ থেকে Downstream Allocation পায়।",
          visualExplanation:
            "নিচের Global RIR ম্যাপে দেখুন কীভাবে IANA থেকে APNIC হয়ে LIR/ISP-র কাছে IP ব্লক ডেলিগেট হয়।",
          realWorldExample:
            "কোন IP কোন দেশের বা কোন ISP-র নামে রেজিস্টার্ড তা Live Tools পেজের RDAP/WHOIS দিয়ে দেখা যায়।",
          stepByStepDemo: [
            "Global RIR ট্যাবে IANA → APNIC → LIR প্রবাহ দেখুন।",
            "খেয়াল রাখুন: IP পাওয়া আর ইন্টারনেট ব্যান্ডউইথ কেনা দুটি সম্পূর্ণ আলাদা বিষয়।",
          ],
          summary: "IANA → RIR (APNIC) → LIR/ISP → Customer হলো IP রিসোর্স ডেলিগেশনের পথ।",
          knowledgeCheck: {
            question: "বাংলাদেশ কোন Regional Internet Registry (RIR)-এর অধীনে পড়ে?",
            options: ["ARIN", "RIPE NCC", "APNIC", "LACNIC"],
            answerIndex: 2,
            explanation: "বাংলাদেশসহ এশিয়া-প্যাসিফিক অঞ্চলের RIR হলো APNIC।",
          },
        },
        en: {
          title: "IANA → APNIC → ISP: Global IP Distribution Hierarchy",
          objectives: [
            "Learn the roles of IANA and the 5 RIRs (APNIC, ARIN, RIPE NCC, LACNIC, AFRINIC)",
            "Separate IP Resource Allocation from Bandwidth Delivery",
            "Understand ASN and RDAP/WHOIS lookups",
          ],
          simpleExplanation:
            "IANA coordinates global IP pools and delegates them to 5 Regional Internet Registries (RIRs), such as APNIC for Asia-Pacific. Not every ISP gets IPs directly from APNIC—many receive downstream allocations from LIRs or upstream providers.",
          visualExplanation:
            "Inspect the Global RIR topology below to trace IP delegation from IANA down to LIRs and ISPs.",
          realWorldExample:
            "You can verify who holds any IP prefix in real time using RDAP/WHOIS in our Live Tools section.",
          stepByStepDemo: [
            "Trace IANA → APNIC → LIR/ISP.",
            "Remember: IP allocation and purchasing Internet transit/bandwidth are separate systems.",
          ],
          summary: "IP delegation flows IANA → RIR → LIR/ISP → Customer.",
          knowledgeCheck: {
            question: "Which RIR serves Bangladesh and the Asia-Pacific region?",
            options: ["ARIN", "RIPE NCC", "APNIC", "LACNIC"],
            answerIndex: 2,
            explanation: "APNIC is the Regional Internet Registry for Asia-Pacific.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 6,
    slug: "level-06-how-isps-work",
    titleBn: "লেভেল ০৬: ISP ও বাংলাদেশ ইনফ্রাস্ট্রাকচার (IIG, NTTN, NIX)",
    titleEn: "Level 06: How ISPs Work (Bangladesh & Global)",
    descBn: "IP Transit, Peering, IIG, NTTN, NIX (BDIX), BTRC ও DHCPv6-PD কীভাবে কাজ করে।",
    descEn: "Understand IP Transit, Peering, IIG, NTTN, NIX, BTRC, and DHCPv6 Prefix Delegation.",
    badgeIcon: "radio",
    xpReward: 140,
    lessons: [
      {
        slug: "l6-bangladesh-isp-architecture",
        interactiveType: "network-isp",
        xpReward: 40,
        estimatedMins: 12,
        bn: {
          title: "বাংলাদেশে ইন্টারনেট কীভাবে কাজ করে: BTRC, IIG, NTTN ও NIX",
          objectives: [
            "IIG (International Internet Gateway) ও IP Transit বোঝা",
            "NTTN (ফাইবার ব্যাকবোন) ও NIX (ডোমেস্টিক পিয়ারিং) পার্থক্য",
            "IP Resource Flow বনাম Internet Traffic Flow আলাদা রাখা",
          ],
          simpleExplanation:
            "বাংলাদেশে BTRC-র নীতিমালায় আন্তর্জাতিক ব্যান্ডউইথ আসে IIG-এর মাধ্যমে। দেশের ভেতরের ট্র্যাফিক (যেমন লোকাল সার্ভার বা BDIX) NIX-এ এক্সচেঞ্জ হয় যাতে গতি বাড়ে ও বিদেশি ব্যান্ডউইথ সাশ্রয় হয়। আর শহর থেকে শহরে ফাইবার সংযোগ দেয় NTTN অপারেটররা।",
          visualExplanation:
            "নিচের সিমুলেটরে Bangladesh ISP মোডে প্যাকেট পাঠিয়ে দেখুন International Upstream, IIG, NIX, NTTN ও Local ISP কীভাবে যুক্ত থাকে।",
          realWorldExample:
            "একজন গ্রাহক যখন বাসায় রাউটার লাগান, তখন লোকাল ISP তাকে DHCPv6-PD-এর মাধ্যমে একটি IPv6 প্রিফিক্স ডেলিগেট করতে পারে।",
          stepByStepDemo: [
            "Bangladesh ISP ট্যাবে IIG এবং NIX-এর অবস্থান দেখুন।",
            "Send Packet চেপে ট্র্যাফিক ফ্লো পরীক্ষা করুন।",
          ],
          summary: "IIG আনে আন্তর্জাতিক ট্র্যাফিক, NIX করে লোকাল পিয়ারিং, আর NTTN দেয় ফাইবার ট্রান্সমিশন।",
          knowledgeCheck: {
            question: "দেশের ভেতরের লোকাল ISP-গুলোর মধ্যে সরাসরি ট্র্যাফিক এক্সচেঞ্জ করে কোনটি?",
            options: ["IIG", "NIX (IXP)", "IANA", "ONU"],
            answerIndex: 1,
            explanation: "NIX (National Internet Exchange / IXP) ডোমেস্টিক পিয়ারিংয়ের মাধ্যমে লোকাল ট্র্যাফিক রাউট করে।",
          },
        },
        en: {
          title: "How ISPs Operate: BTRC, IIG, NTTN & NIX Architecture",
          objectives: [
            "Understand IIG (International Internet Gateway) and IP Transit",
            "Learn NTTN fiber transmission vs NIX domestic peering",
            "Distinguish IP delegation from traffic routing",
          ],
          simpleExplanation:
            "In Bangladesh's layered telecom model, IIGs provide international IP transit, NTTNs carry nationwide fiber backbone transmission, and NIX exchanges domestic traffic locally between ISPs.",
          visualExplanation:
            "Explore the Bangladesh ISP topology below and click Send Packet to simulate traffic flow.",
          realWorldExample:
            "Home routers often receive an IPv6 prefix from the ISP using DHCPv6-PD (Prefix Delegation).",
          stepByStepDemo: [
            "Inspect IIG, NIX, NTTN, and Local ISP nodes.",
            "Click Send Packet to trace the route.",
          ],
          summary: "IIG handles international transit, NIX handles local peering, and NTTN handles fiber transport.",
          knowledgeCheck: {
            question: "Which entity handles domestic peering traffic between local ISPs?",
            options: ["IIG", "NIX (IXP)", "IANA", "ONU"],
            answerIndex: 1,
            explanation: "NIX (National Internet Exchange) peers domestic traffic locally.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 7,
    slug: "level-07-home-networking",
    titleBn: "লেভেল ০৭: হোম নেটওয়ার্কিং ও রিমোট অ্যাক্সেস",
    titleEn: "Level 07: Home Networking & Remote Access",
    descBn: "Optical Fiber, ONU, Router, LAN/WAN, Port Forwarding, Firewall, VPN, SSH ও IPv6 রিমোট অ্যাক্সেস।",
    descEn: "Optical Fiber, ONU, Router, LAN/WAN, Port Forwarding, Firewall, VPN, SSH, and IPv6 remote access.",
    badgeIcon: "home",
    xpReward: 130,
    lessons: [
      {
        slug: "l7-home-remote-access",
        interactiveType: "network-home",
        xpReward: 35,
        estimatedMins: 10,
        bn: {
          title: "হোম নেটওয়ার্ক ও রিমোট অ্যাক্সেস: শুধু Public IP-ই কি যথেষ্ট?",
          objectives: [
            "Optical Fiber → ONU → Home Router → LAN ডিভাইস সংযোগ বোঝা",
            "কেন শুধু Public IP থাকলেই Remote Access কাজ করে না",
            "Firewall, Port Forwarding ও VPN-এর প্রয়োজনীয়তা",
          ],
          simpleExplanation:
            "অনেকেই মনে করেন ডিভাইসে Public IP থাকলেই বাইরে থেকে SSH বা Remote Desktop করা যায়—এটি ভুল ধারণা। Public IP-এর পাশাপাশি রাউটারের Firewall রুল, সঠিক Gateway এবং সার্ভিস কনফিগারেশন ঠিক থাকতে হয়।",
          visualExplanation:
            "নিচের হোম নেটওয়ার্ক সিমুলেটরে 'Firewall Rule Allowed' আনচেক করে প্যাকেট পাঠিয়ে দেখুন কী ঘটে!",
          realWorldExample:
            "অফিস থেকে বাসার NAS-এ ঢুকতে চাইলে রাউটারে VPN বা IPv6 ফায়ারওয়াল পারমিশন খোলা থাকতে হবে।",
          stepByStepDemo: [
            "সঠিক Gateway (192.168.1.1) ও Firewall চেকবক্স অন রেখে টেস্ট করুন।",
            "এরপর Firewall অফ করে দেখুন প্যাকেট ব্লক হয়ে যাচ্ছে।",
          ],
          summary: "রিমোট অ্যাক্সেসের জন্য Public IP + Routing + Firewall + Service সবগুলো সঠিক হতে হয়।",
          knowledgeCheck: {
            question: "কোনো সার্ভারে Public IP থাকা সত্ত্বেও রিমোট কানেকশন ব্যর্থ হওয়ার অন্যতম প্রধান কারণ কী?",
            options: ["ক্যাবল কালার", "Firewall রুল ব্লক থাকা", "মনিটর বন্ধ থাকা", "CPU বেশি থাকা"],
            answerIndex: 1,
            explanation: "Public IP-র পাশাপাশি Firewall, Routing ও Service কনফিগারেশন অনুমোদিত হতে হয়।",
          },
        },
        en: {
          title: "Home Networks & Remote Access: Why Public IP Alone Isn't Enough",
          objectives: [
            "Trace Fiber → ONU → Router → LAN devices",
            "Learn why Public IP alone does not guarantee remote access",
            "Test Firewall, Gateway, and VPN concepts",
          ],
          simpleExplanation:
            "Having a Public IP does not automatically grant remote access. Routing, Gateway settings, Firewall rules, and listening services must all be properly configured.",
          visualExplanation:
            "Toggle the Firewall checkbox or change the Gateway IP in the simulator below and watch how packets behave.",
          realWorldExample:
            "Accessing a home NAS from an office over IPv6 still requires the home router's IPv6 firewall to permit the port.",
          stepByStepDemo: [
            "Test with 192.168.1.1 and Firewall allowed.",
            "Uncheck Firewall to see the packet drop.",
          ],
          summary: "Remote access requires Public IP + valid Routing + Firewall rules + running Service.",
          knowledgeCheck: {
            question: "Why can remote access fail even when a device has a Public IP?",
            options: ["Cable color", "Firewall blocking the port", "Monitor off", "RAM size"],
            answerIndex: 1,
            explanation: "Firewall rules and routing must allow inbound traffic to the service.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 8,
    slug: "level-08-dns-web-hosting",
    titleBn: "লেভেল ০৮: DNS ও ওয়েব হোস্টিং",
    titleEn: "Level 08: DNS & Web Hosting",
    descBn: "DNS Resolution, A, AAAA, CNAME, MX, TXT, PTR (Reverse DNS), Dual Stack ও VPS হোস্টিং।",
    descEn: "DNS Resolution, A, AAAA, CNAME, MX, TXT, PTR (Reverse DNS), Dual Stack, and VPS Hosting.",
    badgeIcon: "server",
    xpReward: 140,
    lessons: [
      {
        slug: "l8-dns-records-simulation",
        interactiveType: "dns-sim",
        xpReward: 40,
        estimatedMins: 10,
        bn: {
          title: "DNS কীভাবে ডোমেইনকে IP-তে রূপান্তর করে (A, AAAA, MX, PTR)",
          objectives: [
            "A (IPv4) বনাম AAAA (IPv6) রেকর্ডের পার্থক্য",
            "MX, NS, CNAME, TXT ও PTR (Reverse DNS)-এর কাজ",
            "Dual-Stack হোস্টিং কীভাবে কাজ করে",
          ],
          simpleExplanation:
            "DNS হলো ইন্টারনেটের ফোনবুক। মানুষ `example.com` মনে রাখে, কিন্তু ব্রাউজার DNS Resolver-কে জিজ্ঞাসা করে এর A (IPv4) বা AAAA (IPv6) অ্যাড্রেস জেনে নেয় এবং সেই IP-তে কানেক্ট করে।",
          visualExplanation:
            "নিচের DNS সিমুলেটরে রেকর্ড এডিট করুন এবং Resolve বাটনে ক্লিক করে ব্রাউজার থেকে ওয়েব সার্ভার পর্যন্ত যাত্রা দেখুন।",
          realWorldExample:
            "ইমেইল সার্ভারের IP-র জন্য PTR (Reverse DNS) রেকর্ড সেট করা অত্যন্ত জরুরি, নতুবা মেইল স্প্যামে যেতে পারে।",
          stepByStepDemo: [
            "Query Type হিসেবে AAAA সিলেক্ট করে Resolve ক্লিক করুন।",
            "Zone টেবিলের মান পরিবর্তন করে আবার টেস্ট করুন।",
          ],
          summary: "A রেকর্ড IPv4-এ এবং AAAA রেকর্ড IPv6-এ পয়েন্ট করে।",
          knowledgeCheck: {
            question: "একটি ডোমেইনকে IPv6 অ্যাড্রেসের সাথে ম্যাপ করতে কোন DNS রেকর্ড ব্যবহৃত হয়?",
            options: ["A", "AAAA", "MX", "PTR"],
            answerIndex: 1,
            explanation: "AAAA (Quad-A) রেকর্ড ডোমেইনকে 128-bit IPv6 অ্যাড্রেসের সাথে যুক্ত করে।",
          },
        },
        en: {
          title: "How DNS Resolves Domains (A, AAAA, MX, PTR)",
          objectives: [
            "Differentiate A (IPv4) and AAAA (IPv6) records",
            "Understand MX, NS, CNAME, TXT, and PTR (Reverse DNS)",
            "Explore Dual-Stack web hosting",
          ],
          simpleExplanation:
            "DNS is the phonebook of the Internet. Humans type domain names, and DNS resolvers look up the A (IPv4) or AAAA (IPv6) record to connect to the server.",
          visualExplanation:
            "Edit the DNS zone records below and click Resolve to animate the Browser → Resolver → Server pipeline.",
          realWorldExample:
            "Mail servers rely on PTR (Reverse DNS) records to verify sender IP identity.",
          stepByStepDemo: [
            "Select AAAA and click Resolve.",
            "Modify records in the table and test again.",
          ],
          summary: "A records point to IPv4; AAAA records point to IPv6.",
          knowledgeCheck: {
            question: "Which DNS record maps a hostname to an IPv6 address?",
            options: ["A", "AAAA", "MX", "PTR"],
            answerIndex: 1,
            explanation: "AAAA records map hostnames to 128-bit IPv6 addresses.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 9,
    slug: "level-09-kvm-vps-networking",
    titleBn: "লেভেল ০৯: KVM VPS হোস্টিং ও IPv6 রাউটিং",
    titleEn: "Level 09: VPS Hosting & KVM Networking",
    descBn: "KVM Hypervisor, Linux Bridge, TAP, Routed vs Bridged Networking, /128 vs /64, NDP Proxy, BGP ও RPKI।",
    descEn: "KVM Hypervisor, Linux Bridge, TAP, Routed vs Bridged, /128 vs /64, NDP Proxy, BGP, and RPKI.",
    badgeIcon: "hard-drive",
    xpReward: 180,
    lessons: [
      {
        slug: "l9-kvm-ipv6-allocation",
        interactiveType: "kvm-sim",
        xpReward: 50,
        estimatedMins: 15,
        bn: {
          title: "KVM হাইপারভাইজারে VPS-এর জন্য IPv6 (/128 বনাম /64) অ্যালোকেশন",
          objectives: [
            "Linux Bridge (br0) ও TAP ইন্টারফেস কীভাবে কাজ করে",
            "Routed /128 হোস্ট অ্যাড্রেস বনাম ডেডিকেটেড /64 সাবনেটের পার্থক্য",
            "BGP, ASN, RPKI/ROA ও IP Reputation-এর গুরুত্ব",
          ],
          simpleExplanation:
            "একটি KVM হোস্টিং প্রভাইডার প্রতিটি VPS-কে আলাদা /64 সাবনেট দিতেই হবে এমন কোনো বাধ্যবাধকতা নেই। প্রভাইডার চাইলে একটি রাউটেড /64 পুল থেকে প্রতিটি VPS-কে ১টি করে /128 হোস্ট অ্যাড্রেসও অ্যাসাইন করতে পারে। আবার ছোট প্রিফিক্স (যেমন /118) অভ্যন্তরীণ রাউটিংয়ে ব্যবহার হলেও গ্লোবাল BGP রুলস ভিন্ন।",
          visualExplanation:
            "নিচের KVM সিমুলেটরে '/128 per VPS' এবং '/64 per VPS' দুটি মোড সুইচ করে নতুন VPS যোগ করুন এবং রাউটিং টেস্ট করুন।",
          realWorldExample:
            "হোস্টিং প্রভাইডাররা গ্লোবাল BGP-তে সাধারণত /48 পর্যন্ত IPv6 ঘোষণা (announce) করে এবং RPKI ROA দিয়ে হাইজ্যাক প্রতিরোধ করে।",
          stepByStepDemo: [
            "Routed /128 মোডে নতুন VPS যোগ করে গেটওয়ে চেক করুন।",
            "Dedicated /64 মোডে সুইচ করে পার্থক্য দেখুন।",
          ],
          summary: "অভ্যন্তরীণ পুল রাউটিং ও গ্লোবাল BGP অ্যানাউন্সমেন্ট নীতিমালা আলাদা।",
          knowledgeCheck: {
            question: "গ্লোবাল BGP-তে কোনো রুট বৈধ কিনা তা ক্রিপ্টোগ্রাফিকভাবে যাচাই করে কোন সিস্টেম?",
            options: ["DHCP", "RPKI / ROA", "APIPA", "NAT64"],
            answerIndex: 1,
            explanation: "RPKI (Resource Public Key Infrastructure) ও ROA দিয়ে বৈধ ASN-এর BGP অ্যানাউন্সমেন্ট যাচাই করা হয়।",
          },
        },
        en: {
          title: "KVM Hypervisor IPv6 Allocation (/128 vs /64)",
          objectives: [
            "Understand Linux Bridge (br0) and TAP interfaces",
            "Contrast routed /128 host addresses vs dedicated /64 subnets",
            "Distinguish internal routing from global BGP & RPKI rules",
          ],
          simpleExplanation:
            "A KVM provider does not have to give every VPS an entire /64. Providers can assign individual /128 host addresses from a routed pool, or route dedicated /64 subnets. Internal pool routing is distinct from global BGP announcement minimums.",
          visualExplanation:
            "Switch between Routed /128 and Dedicated /64 modes in the KVM Lab below, add VPS nodes, and verify routing.",
          realWorldExample:
            "Providers use RPKI ROAs and IRR records so upstream transit networks validate their BGP announcements.",
          stepByStepDemo: [
            "Add VPS instances in /128 mode and run the connectivity test.",
            "Switch to /64 mode to compare gateway architecture.",
          ],
          summary: "Routed /128 host pools and dedicated /64 subnets serve different virtualization architectures.",
          knowledgeCheck: {
            question: "Which security framework cryptographically validates BGP prefix origin announcements?",
            options: ["DHCP", "RPKI / ROA", "APIPA", "NAT64"],
            answerIndex: 1,
            explanation: "RPKI and Route Origin Authorizations (ROA) validate which ASN is authorized to announce a prefix.",
          },
        },
      },
    ],
  },
  {
    levelNumber: 10,
    slug: "level-10-pro-network-engineering",
    titleBn: "লেভেল ১০: প্রফেশনাল নেটওয়ার্ক ইঞ্জিনিয়ারিং ও ট্রাবলশুটিং",
    titleEn: "Level 10: Professional Network Engineering",
    descBn: "OSI Model, TCP/IP, TCP vs UDP, OSPF, BGP, Multi-homing এবং CLI কমান্ড দিয়ে নেটওয়ার্ক ট্রাবলশুটিং।",
    descEn: "OSI & TCP/IP models, TCP vs UDP, OSPF, BGP, Multi-homing, and CLI network troubleshooting.",
    badgeIcon: "terminal",
    xpReward: 200,
    lessons: [
      {
        slug: "l10-troubleshooting-cli-lab",
        interactiveType: "terminal",
        xpReward: 50,
        estimatedMins: 15,
        bn: {
          title: "প্রফেশনাল ট্রাবলশুটিং: ping, traceroute, ip route ও dig",
          objectives: [
            "OSI ৭টি লেয়ার ও TCP vs UDP বোঝা",
            "Static Routing বনাম Dynamic Routing (OSPF, BGP)",
            "Simulated Terminal ব্যবহার করে নেটওয়ার্ক ডিবাগ করা",
          ],
          simpleExplanation:
            "একজন প্রো নেটওয়ার্ক ইঞ্জিনিয়ারের প্রধান অস্ত্র হলো সঠিক ডায়াগনস্টিক কমান্ড। `ip addr` দিয়ে ইন্টারফেস, `ip -6 route` দিয়ে রাউটিং টেবিল, `ping` দিয়ে কানেক্টিভিটি এবং `dig` দিয়ে DNS সমস্যা ধরা যায়।",
          visualExplanation:
            "নিচের Simulated Lab Terminal-এ `ip addr`, `ip -6 route`, `ping 2001:db8::1`, `dig example.com AAAA` লিখে প্র্যাকটিস করুন।",
          realWorldExample:
            "যদি IP-তে ping পাওয়া যায় কিন্তু ডোমেইন দিয়ে সাইট না খোলে, তবে বুঝতে হবে সমস্যাটি DNS-এ (Layer 7), রাউটিংয়ে নয়।",
          stepByStepDemo: [
            "টার্মিনালে `ip addr` লিখে ইন্টারফেস দেখুন।",
            "`ip -6 route` দিয়ে ডিফল্ট গেটওয়ে যাচাই করুন।",
          ],
          summary: "ধাপে ধাপে Layer 1 → Layer 3 → Layer 7 চেক করলে যেকোনো নেটওয়ার্ক সমস্যা দ্রুত ধরা যায়।",
          knowledgeCheck: {
            question: "IP অ্যাড্রেসে Ping পাওয়া গেলে কিন্তু ডোমেইন নাম কাজ না করলে কোন টুল দিয়ে চেক করবেন?",
            options: ["dig / nslookup", "fdisk", "chmod", "lsblk"],
            answerIndex: 0,
            explanation: "dig বা nslookup দিয়ে DNS রেজোলিউশন সমস্যা যাচাই করা হয়।",
          },
        },
        en: {
          title: "Professional Troubleshooting: ping, traceroute, ip route & dig",
          objectives: [
            "Review OSI 7 layers and TCP vs UDP",
            "Contrast Static vs Dynamic Routing (OSPF, BGP)",
            "Debug network issues using the Simulated Terminal",
          ],
          simpleExplanation:
            "Professional network engineers isolate faults layer by layer using `ip addr`, `ip -6 route`, `ping`, `traceroute`, and `dig`.",
          visualExplanation:
            "Run commands in the Simulated Terminal below (clearly simulated inside the virtual lab environment).",
          realWorldExample:
            "If `ping 192.0.2.10` succeeds but the domain fails to load, the issue is DNS rather than Layer 3 routing.",
          stepByStepDemo: [
            "Run `ip addr` to inspect interfaces.",
            "Run `ip -6 route` and `dig example.com AAAA`.",
          ],
          summary: "Systematic layer-by-layer testing quickly isolates routing vs DNS vs firewall issues.",
          knowledgeCheck: {
            question: "If direct IP ping works but the domain name fails, which tool diagnoses the issue?",
            options: ["dig / nslookup", "fdisk", "chmod", "lsblk"],
            answerIndex: 0,
            explanation: "dig and nslookup diagnose DNS resolution failures.",
          },
        },
      },
    ],
  },
];

const ACHIEVEMENTS = [
  {
    slug: "networking-beginner",
    titleBn: "নেটওয়ার্কিং বিগিনার",
    titleEn: "Networking Beginner",
    descBn: "প্রথম লেসন সম্পন্ন করার পুরস্কার",
    descEn: "Completed your first networking lesson",
    icon: "compass",
    xpBonus: 25,
    criteria: { type: "lessons_completed", count: 1 },
  },
  {
    slug: "ipv4-explorer",
    titleBn: "IPv4 এক্সপ্লোরার",
    titleEn: "IPv4 Explorer",
    descBn: "IPv4 ফান্ডামেন্টালস লেসন সম্পন্ন",
    descEn: "Mastered IPv4 Fundamentals",
    icon: "cpu",
    xpBonus: 40,
    criteria: { type: "xp_min", xp: 60 },
  },
  {
    slug: "subnetting-master",
    titleBn: "সাবনেটিং মাস্টার",
    titleEn: "Subnetting Master",
    descBn: "সাবনেটিং ও CIDR চ্যালেঞ্জ সমাধান",
    descEn: "Mastered Subnetting & CIDR",
    icon: "scissors",
    xpBonus: 50,
    criteria: { type: "xp_min", xp: 100 },
  },
  {
    slug: "ipv6-explorer",
    titleBn: "IPv6 এক্সপ্লোরার",
    titleEn: "IPv6 Explorer",
    descBn: "IPv6 128-bit প্রিফিক্স ল্যাব সম্পন্ন",
    descEn: "Completed the IPv6 128-bit Prefix Lab",
    icon: "layers",
    xpBonus: 60,
    criteria: { type: "xp_min", xp: 150 },
  },
  {
    slug: "isp-architect",
    titleBn: "ISP আর্কিটেক্ট",
    titleEn: "ISP Architect",
    descBn: "ISP ও গ্লোবাল রাউটিং সম্পন্ন",
    descEn: "Completed ISP & Global Routing",
    icon: "globe",
    xpBonus: 75,
    criteria: { type: "xp_min", xp: 250 },
  },
];

async function main() {
  console.log("Seeding IP Networking Academy...");

  // 1. Roles
  for (const r of ["STUDENT", "INSTRUCTOR", "ADMIN"]) {
    await prisma.role.upsert({
      where: { name: r },
      update: {},
      create: { name: r, description: `${r} role` },
    });
  }

  // 2. Admin & Demo Student Accounts (override via env in production)
  const adminEmail = process.env.SEED_ADMIN_EMAIL || "admin@example.com";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMeAdmin123!";
  const adminHash = await bcrypt.hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: UserRole.ADMIN },
    create: {
      name: "Academy Admin",
      email: adminEmail,
      passwordHash: adminHash,
      role: UserRole.ADMIN,
      emailVerified: new Date(),
      xp: 500,
      currentLevel: 10,
      profile: { create: { country: "Bangladesh", experienceLevel: "advanced" } },
      learningStreak: { create: { currentStreak: 7, longestStreak: 7 } },
    },
  });

  const studentEmail = process.env.SEED_STUDENT_EMAIL || "student@example.com";
  const studentPassword = process.env.SEED_STUDENT_PASSWORD || "ChangeMeStudent123!";
  const studentHash = await bcrypt.hash(studentPassword, 12);
  await prisma.user.upsert({
    where: { email: studentEmail },
    update: {},
    create: {
      name: "Demo Student",
      email: studentEmail,
      passwordHash: studentHash,
      role: UserRole.STUDENT,
      emailVerified: new Date(),
      xp: 0,
      currentLevel: 1,
      profile: { create: { country: "Bangladesh", experienceLevel: "beginner" } },
      learningStreak: { create: { currentStreak: 1, longestStreak: 1 } },
    },
  });

  // 3. Learning Path
  const path = await prisma.learningPath.upsert({
    where: { slug: "complete-ip-mastery" },
    update: {},
    create: {
      slug: "complete-ip-mastery",
      titleBn: "সম্পূর্ণ IPv4 ও IPv6 মাস্টারি রোডম্যাপ",
      titleEn: "Complete IPv4 & IPv6 Mastery Path",
      descBn: "শূন্য থেকে প্রফেশনাল নেটওয়ার্ক ইঞ্জিনিয়ার হওয়ার ১০-লেভেল গাইড।",
      descEn: "10-level interactive journey from beginner to professional network engineer.",
      orderIndex: 1,
    },
  });

  // 4. Courses, Modules, Lessons, Translations, Quizzes
  for (const c of COURSES) {
    const course = await prisma.course.upsert({
      where: { slug: c.slug },
      update: {
        titleBn: c.titleBn,
        titleEn: c.titleEn,
        descBn: c.descBn,
        descEn: c.descEn,
        levelNumber: c.levelNumber,
        badgeIcon: c.badgeIcon,
        xpReward: c.xpReward,
      },
      create: {
        learningPathId: path.id,
        slug: c.slug,
        levelNumber: c.levelNumber,
        titleBn: c.titleBn,
        titleEn: c.titleEn,
        descBn: c.descBn,
        descEn: c.descEn,
        badgeIcon: c.badgeIcon,
        xpReward: c.xpReward,
        orderIndex: c.levelNumber,
      },
    });

    const mod = await prisma.module.upsert({
      where: { courseId_slug: { courseId: course.id, slug: "core-module" } },
      update: {},
      create: {
        courseId: course.id,
        slug: "core-module",
        titleBn: c.titleBn,
        titleEn: c.titleEn,
        orderIndex: 1,
      },
    });

    for (let i = 0; i < c.lessons.length; i++) {
      const l = c.lessons[i];
      const lesson = await prisma.lesson.upsert({
        where: { slug: l.slug },
        update: {
          interactiveType: l.interactiveType,
          xpReward: l.xpReward,
          estimatedMins: l.estimatedMins,
        },
        create: {
          moduleId: mod.id,
          slug: l.slug,
          orderIndex: i + 1,
          interactiveType: l.interactiveType,
          xpReward: l.xpReward,
          estimatedMins: l.estimatedMins,
        },
      });

      await prisma.lessonTranslation.upsert({
        where: { lessonId_lang: { lessonId: lesson.id, lang: "bn" } },
        update: { ...l.bn },
        create: { lessonId: lesson.id, lang: "bn", ...l.bn },
      });

      await prisma.lessonTranslation.upsert({
        where: { lessonId_lang: { lessonId: lesson.id, lang: "en" } },
        update: { ...l.en },
        create: { lessonId: lesson.id, lang: "en", ...l.en },
      });
    }
  }

  // 5. Seed Main Exam Quiz
  const mainQuiz = await prisma.quiz.upsert({
    where: { slug: "ip-networking-master-quiz" },
    update: {},
    create: {
      slug: "ip-networking-master-quiz",
      titleBn: "IPv4 ও IPv6 চূড়ান্ত মূল্যায়ন পরীক্ষা",
      titleEn: "IPv4 & IPv6 Mastery Assessment",
      descBn: "সব লেভেলের কনসেপ্ট যাচাই করে সার্টিফিকেট অর্জন করুন।",
      descEn: "Test your knowledge across all levels to earn your certificate.",
      timeLimitSec: 600,
      passingScore: 70,
      xpReward: 100,
      isFinalExam: true,
    },
  });

  const existingQ = await prisma.question.count({ where: { quizId: mainQuiz.id } });
  if (existingQ === 0) {
    const questionsData = [
      {
        type: QuestionType.MCQ,
        promptBn: "IPv6 অ্যাড্রেস মোট কত বিটের হয়?",
        promptEn: "How many bits long is an IPv6 address?",
        explanationBn: "IPv6 অ্যাড্রেস ১২৮-বিটের হয়, যা ৮টি হেক্সাডেসিমেল গ্রুপে লেখা হয়।",
        explanationEn: "IPv6 addresses are 128 bits long, written in 8 hexadecimal groups.",
        options: [
          { labelBn: "32-bit", labelEn: "32-bit", isCorrect: false },
          { labelBn: "64-bit", labelEn: "64-bit", isCorrect: false },
          { labelBn: "128-bit", labelEn: "128-bit", isCorrect: true },
          { labelBn: "256-bit", labelEn: "256-bit", isCorrect: false },
        ],
      },
      {
        type: QuestionType.MCQ,
        promptBn: "সাধারণ IPv6 LAN ও SLAAC-এর জন্য স্ট্যান্ডার্ড প্রিফিক্স কোনটি?",
        promptEn: "What is the standard IPv6 prefix length for ordinary LANs and SLAAC?",
        explanationBn: "SLAAC অটো-কনফিগারেশনের জন্য স্ট্যান্ডার্ড হলো /64।",
        explanationEn: "/64 is the standard prefix length for ordinary LANs and SLAAC.",
        options: [
          { labelBn: "/64", labelEn: "/64", isCorrect: true },
          { labelBn: "/118", labelEn: "/118", isCorrect: false },
          { labelBn: "/127", labelEn: "/127", isCorrect: false },
          { labelBn: "/128", labelEn: "/128", isCorrect: false },
        ],
      },
      {
        type: QuestionType.MCQ,
        promptBn: "RFC 5737 অনুযায়ী ডকুমেন্টেশন উদাহরণের জন্য সংরক্ষিত IPv4 রেঞ্জ কোনটি?",
        promptEn: "Which IPv4 block is reserved for documentation examples (RFC 5737)?",
        explanationBn: "192.0.2.0/24, 198.51.100.0/24 এবং 203.0.113.0/24 ডকুমেন্টেশনের জন্য সংরক্ষিত।",
        explanationEn: "192.0.2.0/24, 198.51.100.0/24, and 203.0.113.0/24 are reserved by RFC 5737.",
        options: [
          { labelBn: "192.0.2.0/24", labelEn: "192.0.2.0/24", isCorrect: true },
          { labelBn: "8.8.8.0/24", labelEn: "8.8.8.0/24", isCorrect: false },
          { labelBn: "1.1.1.0/24", labelEn: "1.1.1.0/24", isCorrect: false },
          { labelBn: "172.16.0.0/12", labelEn: "172.16.0.0/12", isCorrect: false },
        ],
      },
      {
        type: QuestionType.MCQ,
        promptBn: "বাংলাদেশে ডোমেস্টিক ISP ট্র্যাফিক পিয়ারিং করে কোনটি?",
        promptEn: "Which infrastructure exchanges domestic ISP traffic in Bangladesh?",
        explanationBn: "NIX (National Internet Exchange) দেশের ভেতরের লোকাল ট্র্যাফিক পিয়ারিং করে।",
        explanationEn: "NIX handles domestic peering traffic between local ISPs.",
        options: [
          { labelBn: "NIX", labelEn: "NIX", isCorrect: true },
          { labelBn: "IANA", labelEn: "IANA", isCorrect: false },
          { labelBn: "ARIN", labelEn: "ARIN", isCorrect: false },
          { labelBn: "NAT64", labelEn: "NAT64", isCorrect: false },
        ],
      },
      {
        type: QuestionType.MCQ,
        promptBn: "IPv6 /118 প্রিফিক্সে গাণিতিকভাবে কয়টি অ্যাড্রেস থাকে?",
        promptEn: "How many IPv6 addresses does a /118 prefix mathematically contain?",
        explanationBn: "128 - 118 = 10 বিট → 2^10 = 1,024টি অ্যাড্রেস।",
        explanationEn: "128 - 118 = 10 host bits → 2^10 = 1,024 addresses.",
        options: [
          { labelBn: "256", labelEn: "256", isCorrect: false },
          { labelBn: "512", labelEn: "512", isCorrect: false },
          { labelBn: "1,024", labelEn: "1,024", isCorrect: true },
          { labelBn: "65,536", labelEn: "65,536", isCorrect: false },
        ],
      },
    ];

    for (let i = 0; i < questionsData.length; i++) {
      const q = questionsData[i];
      await prisma.question.create({
        data: {
          quizId: mainQuiz.id,
          type: q.type,
          promptBn: q.promptBn,
          promptEn: q.promptEn,
          explanationBn: q.explanationBn,
          explanationEn: q.explanationEn,
          orderIndex: i + 1,
          options: {
            create: q.options.map((o, idx) => ({ ...o, orderIndex: idx + 1 })),
          },
        },
      });
    }
  }

  // 6. Achievements
  for (const a of ACHIEVEMENTS) {
    await prisma.achievement.upsert({
      where: { slug: a.slug },
      update: a,
      create: a,
    });
  }

  console.log("Seed completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
