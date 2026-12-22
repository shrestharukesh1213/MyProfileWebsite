import html from "../assets/html.svg";
import css from "../assets/css.svg";
import js from "../assets/javascript.svg";
import react from "../assets/react.svg";
import flutter from "../assets/flutter.svg";
import dart from "../assets/dart.svg";
import git from "../assets/git.svg";
import github from "../assets/github.svg";
import firebase from "../assets/firebase.svg";
import java from "../assets/java.svg";
import kotlin from "../assets/kotlin.svg";
import spring from "../assets/spring.svg";
import mysql from "../assets/mysql.svg";
import c from "../assets/c.svg";
import tailwind from "../assets/tailwindcss.svg";
import csharp from "../assets/csharp.svg";
import dotnetcore from "../assets/dotnetcore.svg";
import postgresql from "../assets/postgresql.svg";
import LinuxIcon from "../components/icons/LinuxIcon.jsx";
import RestIcon from "../components/icons/RestIcon.jsx";
import StateIcon from "../components/icons/StateIcon.jsx";

// ---------------------------------------------------------------------------
// Single source of truth for site content. Synced with public/resume.pdf.
// TODO items for Rukesh:
//  - Drop a portrait at `public/portrait.jpg` and set PROFILE.photo to it
//    (Hero automatically swaps the abstract art for your photo).
// ---------------------------------------------------------------------------

export const EMAIL = "shrestha.rukesh13@gmail.com";
export const GITHUB_PROFILE = "https://github.com/shrestharukesh1213";
export const LINKEDIN_URL = "https://www.linkedin.com/in/shrestharukesh/";
export const WEBSITE_URL = "https://shrestharukesh1213.com.np";

export const PROFILE = {
  name: "Rukesh Shrestha",
  firstName: "Rukesh",
  lastName: "Shrestha",
  role: "Mobile & Web Developer",
  location: "Nepal",
  // Set to "/portrait.jpg" (file in public/) once you add a photo.
  photo: "",
};

export const SKILL_GROUPS = [
  {
    key: "mobile",
    title: "Mobile",
    items: [
      { name: "Flutter", note: "Cross-platform apps", icon: flutter },
      { name: "Dart", note: "App logic & state", icon: dart },
      { name: "GetX / Riverpod", note: "State management, Provider", Icon: StateIcon },
      { name: "Firebase", note: "Auth, database, hosting", icon: firebase },
    ],
  },
  {
    key: "web",
    title: "Web",
    items: [
      { name: "React", note: "Component-based UI", icon: react },
      { name: "JavaScript", note: "Web logic", icon: js },
      { name: "Tailwind CSS", note: "Utility-first styling", icon: tailwind },
      { name: "HTML", note: "Semantic markup", icon: html },
      { name: "CSS", note: "Responsive layouts", icon: css },
    ],
  },
  {
    key: "backend",
    title: "Backend & native",
    items: [
      { name: "C#", note: "ASP.NET Core backends", icon: csharp },
      { name: "ASP.NET Core", note: "REST APIs, Identity, EF Core", icon: dotnetcore },
      { name: "PostgreSQL", note: "Relational databases", icon: postgresql },
      { name: "Java", note: "Spring Boot REST services", icon: java },
      { name: "Spring Boot", note: "Backend APIs", icon: spring },
      { name: "Kotlin", note: "Native Android", icon: kotlin },
      { name: "REST", note: "API design & integration", Icon: RestIcon },
      { name: "MySQL", note: "Relational databases", icon: mysql },
      { name: "C", note: "Foundations", icon: c },
    ],
  },
  {
    key: "tools",
    title: "Tools",
    items: [
      { name: "Git", note: "Version control", icon: git },
      { name: "GitHub", note: "Reviews & collaboration", icon: github },
      { name: "Linux", note: "Daily environment", Icon: LinuxIcon },
    ],
  },
];

export const PROJECTS = [
  {
    title: "Hello Service",
    meta: "Current role · Mobile",
    summary:
      "Maintain two existing Flutter apps and built a third covering wallet recharge, bank transfers, and parcel management using GetX, Riverpod, and REST APIs.",
    stack: ["Flutter", "GetX", "Riverpod", "Firebase"],
    featured: true,
  },
  {
    title: "GharSathi Rental App",
    meta: "Team project · Mobile",
    summary:
      "Rental management app with authentication, property listings, and bookings.",
    stack: ["Flutter", "Firebase"],
    url: "https://github.com/shrestharukesh1213/gharsathi",
  },
  {
    title: "MutualBook",
    meta: "Internship · Mobile",
    summary:
      "Flutter social app with real-time likes and comments, REST API integration, and Provider state management.",
    stack: ["Flutter", "Firebase", "REST"],
  },
  {
    title: "Blog platform",
    meta: "Solo · Full-stack",
    summary:
      "Personal blog monorepo with a React web app, a Flutter Android app, and an ASP.NET Core API using Identity auth, EF Core, and PostgreSQL.",
    stack: ["React", "Tailwind CSS", "Flutter", "ASP.NET Core", "PostgreSQL"],
    url: "https://github.com/shrestharukesh1213/my-blog",
  },
  {
    title: "SimpleDownloader",
    meta: "Android",
    summary:
      "Minimal Kotlin download manager with no extra dependencies.",
    stack: ["Kotlin", "Android"],
    url: "https://github.com/shrestharukesh1213/SimpleDownloader",
  },
  {
    title: "Book Website",
    meta: "Web",
    summary:
      "Static book details site written in plain HTML and CSS.",
    stack: ["HTML", "CSS"],
    url: "https://shrestharukesh1213.github.io/Basic-Website/",
  },
];

export const JOURNEY = [
  {
    phase: "Apr 2026 – Present",
    title: "Mobile Developer · Hello Service",
    text: "Maintain two production Flutter apps and built a third for wallet recharge, bank transfers, and parcel management. Review code with backend and QA teams.",
  },
  {
    phase: "Feb 2025 – Jun 2025",
    title: "Flutter Intern · Miraai Technologies",
    text: "Built MutualBook with REST integration, debugging, and Git code reviews alongside designers, backend engineers, and QA.",
  },
  {
    phase: "2020 – 2025",
    title: "B.Sc. CSIT · Kathford College",
    text: "Data structures, algorithms, web design, databases, AI, e-commerce, and cloud computing.",
  },
];

export const SOCIALS = [
  { label: "GitHub", handle: "shrestharukesh1213", url: GITHUB_PROFILE },
  { label: "LinkedIn", handle: "Rukesh Shrestha", url: LINKEDIN_URL },
  { label: "Website", handle: "shrestharukesh1213.com.np", url: WEBSITE_URL },
  { label: "Email", handle: EMAIL, url: `mailto:${EMAIL}` },
];
