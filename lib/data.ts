import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import lexiconIconImg from "@/public/lexicon_icon.png";
import dadBirthdayImg from "@/public/dad_birthday.png";
import powerPilotImg from "@/public/power_pilot.png";
import chessClubImg from "@/public/chess_club.webp";
import codingalCertificateImg from "@/public/codingal_certificate.webp";
import mathTestImg from "@/public/math_test.webp";
import gtInvitationImg from "@/public/gt_invitation.webp";
import swimmingImg from "@/public/swimming.webp";

export type ExperienceEntry = {
  title: string;
  company: string;
  location: string;
  description: string;
  icon: React.ReactNode;
  logo?: string;
  date: string;
};


export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Activities",
    hash: "#activities",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData: ExperienceEntry[] = [
  {
    title: "AI & Coding Class",
    company: "Codingal · Student",
    location: "Online",
    description:
      "Learning Artificial Intelligence and coding at Codingal. Earned the AI & Coding Star certificate and scored in the top 10% of the AI & coding test, which moved me up to the Grade 5 level.",
    icon: React.createElement(CgWorkAlt),
    date: "December 23, 2026",
  },
  {
    title: "Chess Club",
    company: "P.S. 121 · Member",
    location: "New York City, NY",
    description: "I play chess and learn strategy in the Chess Club at P.S. 121.",
    icon: React.createElement(CgWorkAlt),
    date: "September 10, 2026",
  },
  {
    title: "Gifted and Talented Program",
    company: "P.S. 121 · Student",
    location: "New York City, NY",
    description:
      "I am in the Gifted and Talented program at P.S. 121. My reading level is O (6th grade level), and my favorite subject is Math.",
    icon: React.createElement(LuGraduationCap),
    date: "September 13, 2021",
  },
] as const;

export const projectsData = [
  {
    title: "Lexicon Dictionary Program",
    description:
      "Lexicon is an offline-first English dictionary for Windows (x64 and x86) that I built with Electron and plain HTML, CSS, and JavaScript. It holds 624,114 words and 692,451 senses from WordNet 3.1, Webster's 1913, WordNet 2025+, and Wiktionary. It has instant search with prefix and typo suggestions, A–Z browse, Word of the Day, saved words, recently viewed, copy definition, and read-aloud speech. It also includes synonyms and antonyms, slang and abbreviations, light and dark themes, and optional online extras for missing words. It has its own JSON API and Windows installers (.exe and .msi) plus a portable zip.",
    tags: ["Electron", "JavaScript", "Dictionary", "Windows"],
    imageUrl: lexiconIconImg,
  },
  {
    title: "Power Pilot iOS App",
    description:
      "Power Pilot is an iPhone app concept and SwiftUI prototype that switches phone performance profiles fast: Battery Saver, Balanced, Performance, and Custom. It uses Apple frameworks only (SwiftUI, Foundation, and UIKit) and has no third-party SDKs. The prototype has a view-model architecture, typed setting models, real-time Low Power Mode updates, a recommendation checklist, and automatic switch to Custom when I edit a preset. It also includes an IPA build script for Xcode.",
    tags: ["Swift", "SwiftUI", "iOS"],
    imageUrl: powerPilotImg,
  },
  {
    title: "Dad's 47th Birthday Program",
    description:
      "A Windows program I made with the Antigravity CLI for my dad's 47th birthday. It is a C# app (.exe) that plays a full animated birthday show: slides with code-style comments, lyrics like happy birth day to you, a 3-tier cake with candles, a music progress bar, and a code-themed background.",
    tags: ["C#", ".exe", "Antigravity CLI"],
    imageUrl: dadBirthdayImg,
  },
] as const;

export const activitiesData = [
  {
    title: "AI & Coding Star Certificate",
    organization: "Codingal",
    date: "December 23, 2026",
    description:
      "I earned the AI & Coding Star certificate from Codingal for completing my first AI & Coding class. I ranked in the top 10% in the AI, coding & technology aptitude assessment and moved up to the Grade 5 level.",
    tags: ["Award", "AI", "Coding"],
    imageUrl: codingalCertificateImg,
  },
  {
    title: "4th Grade Math & Reading Test",
    organization: "P.S. 121",
    date: "October 14, 2026",
    description:
      "I was in the top 10 in Math, Coding & AI, and Reading. My math is at the 8th grade level.",
    tags: ["Award", "Math", "Reading"],
    imageUrl: mathTestImg,
  },
  {
    title: "Gifted and Talented Program",
    organization: "P.S. 121",
    date: "September 13, 2021",
    description:
      "I am part of the Gifted and Talented program at P.S. 121 in New York City.",
    tags: ["School", "Gifted and Talented"],
    imageUrl: gtInvitationImg,
  },
  {
    title: "Chess Club",
    organization: "P.S. 121",
    date: "September 10, 2026",
    description:
      "I play chess and learn strategy in the Chess Club at P.S. 121.",
    tags: ["Club", "Chess"],
    imageUrl: chessClubImg,
  },
  {
    title: "Swimming",
    organization: "Take Me to the Water",
    date: "2026",
    description:
      "I swim at Take Me to the Water. I am learning water safety and how to swim.",
    tags: ["Sport", "Swimming"],
    imageUrl: swimmingImg,
  },
] as const;

export const skillGroups = [
  {
    title: "Coding",
    items: ["Python", "JavaScript", "C#", "Swift", "SwiftUI", "Electron"],
  },
  {
    title: "Artificial Intelligence",
    items: [
      "Understanding AI",
      "Learning how AI works",
      "Codingal AI & coding class",
    ],
  },
  {
    title: "School",
    items: [
      "Gifted and Talented program",
      "P.S. 121",
      "Reading level: O (6th grade level)",
      "Favorite subject: Math",
    ],
  },
  {
    title: "Languages & Activities",
    items: ["English", "Bangla", "Chess Club"],
  },
] as const;
