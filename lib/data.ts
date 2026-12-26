import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import wordanalyticsImg from "@/public/portweb3.png";
import rmtdevImg from "@/public/snake.png";
import hackathonTeamImg from "@/public/Hackathon Team.jpeg";
import sharktankImg from "@/public/sharktank.jpg";
import epicLabImg from "@/public/Epic Lab.jpg";
import icFabTeamV2Img from "@/public/IC Fab Team V2.png";
import ugaAstroResearchImg from "@/public/uga astro research.jpg";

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
    title: "Gifted and Talented Program",
    company: "P.S. 121 · Student",
    location: "New York City, NY",
    description:
      "I am in the Gifted and Talented program at P.S. 121. My reading level is O (6th grade level), and my favorite subject is Math.",
    icon: React.createElement(LuGraduationCap),
    date: "September 13, 2021",
  },
  {
    title: "Chess Club",
    company: "P.S. 121 · Member",
    location: "New York City, NY",
    description: "I play chess and learn strategy in the Chess Club at P.S. 121.",
    icon: React.createElement(CgWorkAlt),
    date: "September 10, 2026",
  },
] as const;

export const projectsData = [
  {
    title: "Dictionary Program",
    description:
      "A dictionary program that I built to look up words and their meanings. I keep improving it as I learn more Python.",
    tags: ["Python", "Dictionary"],
    imageUrl: wordanalyticsImg,
  },
  {
    title: "iOS App",
    description:
      "An iOS app made with Swift. I am learning how to build apps for iPhone and make them easy to use.",
    tags: ["Swift", "iOS"],
    imageUrl: rmtdevImg,
  },
] as const;

export const activitiesData = [
  {
    title: "AI & Coding Star Certificate",
    organization: "Codingal",
    date: "December 23, 2026",
    description:
      "I earned the AI & Coding Star certificate from Codingal for my AI and coding class.",
    tags: ["Award", "AI", "Coding"],
    imageUrl: hackathonTeamImg,
  },
  {
    title: "Top 10% in AI & Coding Test",
    organization: "Codingal",
    date: "December 23, 2026",
    description:
      "I scored in the top 10% of the AI & coding test, so I moved up to the Grade 5 level.",
    tags: ["Award", "AI", "Coding"],
    imageUrl: sharktankImg,
  },
  {
    title: "Gifted and Talented Program",
    organization: "P.S. 121",
    date: "September 13, 2021",
    description:
      "I am part of the Gifted and Talented program at P.S. 121 in New York City.",
    tags: ["School", "Gifted and Talented"],
    imageUrl: epicLabImg,
  },
  {
    title: "Chess Club",
    organization: "P.S. 121",
    date: "September 10, 2026",
    description:
      "I play chess and learn strategy in the Chess Club at P.S. 121.",
    tags: ["Club", "Chess"],
    imageUrl: icFabTeamV2Img,
  },
  {
    title: "Codingal AI & Coding Class",
    organization: "Codingal",
    date: "December 23, 2026",
    description:
      "I take an AI and coding class at Codingal where I learn how Artificial Intelligence works.",
    tags: ["Class", "AI", "Coding"],
    imageUrl: ugaAstroResearchImg,
  },
] as const;

export const skillGroups = [
  {
    title: "Coding",
    items: ["Python", "Swift", "Dictionary program", "iOS app"],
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
