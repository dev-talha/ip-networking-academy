export type Lang = "bn" | "en";

export const UI_STRINGS = {
  bn: {
    brand: "IP নেটওয়ার্কিং একাডেমি",
    brandSub: "খেলতে খেলতে IPv4 ও IPv6 শিখুন",
    nav: {
      home: "হোম",
      questMap: "কোয়েস্ট ম্যাপ",
      labs: "ইন্টারঅ্যাক্টিভ ল্যাব",
      tools: "লাইভ টুলস",
      challenges: "চ্যালেঞ্জ",
      leaderboard: "লিডারবোর্ড",
      dashboard: "ড্যাশবোর্ড",
      admin: "অ্যাডমিন",
      login: "লগইন",
      register: "রেজিস্টার",
      logout: "লগআউট",
    },
    hero: {
      badge: "গেমিফাইড IPv4 ও IPv6 একাডেমি",
      title: "গেম খেলার মতো করে IP Networking ও Internet Architecture শিখুন",
      subtitle:
        "একদম শূন্য থেকে শুরু করে প্রফেশনাল নেটওয়ার্ক ইঞ্জিনিয়ার হওয়ার যাত্রা। কোনো বোরিং টেক্সটবুক নয়—লাইভ সিমুলেটর, পাজল, অ্যানিমেটেড প্যাকেট আর চ্যালেঞ্জের মাধ্যমে শিখুন!",
      startQuest: "অ্যাডভেঞ্চার শুরু করুন",
      exploreLabs: "সিমুলেটর দেখুন",
    },
    common: {
      xp: "XP",
      streak: "স্ট্রিক",
      level: "লেভেল",
      locked: "লক করা",
      completed: "সম্পন্ন",
      start: "শুরু করুন",
      continue: "চালিয়ে যান",
      nextLesson: "পরবর্তী লেসন",
      submit: "জমা দিন",
      reset: "রিসেট",
      loading: "লোড হচ্ছে...",
    },
  },
  en: {
    brand: "IP Networking Academy",
    brandSub: "Learn IPv4 & IPv6 Like a Game",
    nav: {
      home: "Home",
      questMap: "Quest Map",
      labs: "Interactive Labs",
      tools: "Live Tools",
      challenges: "Challenges",
      leaderboard: "Leaderboard",
      dashboard: "Dashboard",
      admin: "Admin",
      login: "Login",
      register: "Register",
      logout: "Logout",
    },
    hero: {
      badge: "Gamified IPv4 & IPv6 Academy",
      title: "Master IP Networking & Internet Architecture by Playing",
      subtitle:
        "Go from absolute beginner to professional network engineer. No boring walls of text—learn with live simulators, visual puzzles, animated packets, and hands-on missions!",
      startQuest: "Start Your Quest",
      exploreLabs: "Explore Simulators",
    },
    common: {
      xp: "XP",
      streak: "Streak",
      level: "Level",
      locked: "Locked",
      completed: "Completed",
      start: "Start",
      continue: "Continue",
      nextLesson: "Next Lesson",
      submit: "Submit",
      reset: "Reset",
      loading: "Loading...",
    },
  },
} as const;

export function t(lang: Lang) {
  return UI_STRINGS[lang] ?? UI_STRINGS.bn;
}
