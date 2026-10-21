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
import LinuxIcon from "../components/icons/LinuxIcon.jsx";
import RestIcon from "../components/icons/RestIcon.jsx";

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
  role: "Mobile + Web Developer",
  stack: "Flutter × React",
  location: "Nepal",
  // Set to "/portrait.jpg" (file in public/) once you add a photo.
  photo: "",
};

// Concrete counts beat rounded-up ones. Three apps at Hello Service, two
// platforms, and a graduation year someone can check.
export const STATS = [
  { value: "3", label: "Apps at Hello Service" },
  { value: "2", label: "Platforms, mobile and web" },
  { value: "2025", label: "CSIT graduate, Kathford" },
];

export const TICKER = [
  "Flutter",
  "Dart",
  "GetX",
  "Riverpod",
  "React",
  "JavaScript",
  "Firebase",
  "Spring Boot",
  "MySQL",
  "Kotlin",
  "Java & REST",
  "HTML & CSS",
  "Git & GitHub",
  "Linux",
];

export const SKILL_GROUPS = [
  {
    key: "mobile",
    title: "Mobile",
    featured: true,
    blurb: "Flutter apps in production, with Firebase behind them.",
    items: [
      { name: "Flutter", note: "Cross-platform apps", level: "Daily driver", icon: flutter },
      { name: "Dart", note: "App logic & state", level: "Daily driver", icon: dart },
      { name: "GetX / Riverpod", note: "State management, plus Provider", level: "Comfortable", mono: "Rx" },
      { name: "Firebase", note: "Auth, database, hosting", level: "Comfortable", icon: firebase },
    ],
  },
  {
    key: "web",
    title: "Web",
    blurb: "React interfaces, mostly reading from REST APIs.",
    items: [
      { name: "React", note: "Component-based web apps", level: "Comfortable", icon: react },
      { name: "JavaScript", note: "Interactive web logic", level: "Comfortable", icon: js },
      { name: "HTML", note: "Accessible page structure", level: "Comfortable", icon: html },
      { name: "CSS", note: "Layouts & responsive styling", level: "Comfortable", icon: css },
    ],
  },
  {
    key: "backend",
    title: "Backend & native",
    blurb: "The blog backend runs on Spring Boot and MySQL.",
    items: [
      { name: "Java", note: "REST backends with Spring Boot", level: "Familiar", icon: java },
      { name: "Spring Boot", note: "Blog backend with MySQL", level: "Familiar", icon: spring },
      { name: "Kotlin", note: "Native Android apps", level: "Familiar", icon: kotlin },
      { name: "REST", note: "API design & consumption", level: "Comfortable", Icon: RestIcon },
      { name: "MySQL", note: "Relational data for APIs", level: "Familiar", icon: mysql },
      { name: "C", note: "Coursework foundations", level: "Familiar", icon: c },
    ],
  },
  {
    key: "tools",
    title: "Toolbox",
    blurb: "Git, GitHub, and a Linux desktop I use every day.",
    items: [
      { name: "Git", note: "Version control", level: "Comfortable", icon: git },
      { name: "GitHub", note: "Collaboration & reviews", level: "Comfortable", icon: github },
      { name: "Linux", note: "Daily development environment", level: "Familiar", Icon: LinuxIcon },
    ],
  },
];

export const PROJECTS = [
  {
    title: "Hello Service",
    tagline: "Payments and parcels in production.",
    meta: "Current role, mobile developer",
    summary:
      "At Hello Service I maintain two existing apps and built a third. It covers wallet recharge, bank transfers, and parcel management, using GetX, Riverpod, and REST APIs.",
    stack: ["Flutter", "GetX", "Riverpod", "Firebase"],
    highlights: [
      "Three apps, two already in production",
      "Stability, UI, and performance fixes",
      "Code reviews with backend and QA",
    ],
    featured: true,
  },
  {
    title: "GharSathi Rental App",
    tagline: "Rentals, listings, and bookings.",
    meta: "Team project, mobile app",
    summary:
      "Rental management system with user login, property listings, and booking. Built with a team using a modular structure and Git.",
    stack: ["Flutter", "Firebase"],
    url: "https://github.com/shrestharukesh1213/gharsathi",
  },
  {
    title: "MutualBook",
    tagline: "A social feed in real time.",
    meta: "Internship project, mobile app",
    summary:
      "A Flutter social app built during my Miraai internship, with real-time likes and comments, REST APIs for auth and the feed, and Provider for state management.",
    stack: ["Flutter", "Firebase", "REST"],
  },
  {
    title: "Blog platform",
    tagline: "React in front, Spring Boot behind.",
    meta: "Solo project, full-stack web",
    summary:
      "Simple blog with a React + Vite frontend and a Spring Boot + MySQL backend, split across two repos.",
    stack: ["React", "Vite", "Spring Boot", "MySQL"],
    links: [
      { label: "Frontend code", url: "https://github.com/shrestharukesh1213/my-blog" },
      { label: "Backend code", url: "https://github.com/shrestharukesh1213/my-blog-backend" },
    ],
  },
  {
    title: "SimpleDownloader",
    tagline: "A download manager in Kotlin, nothing extra.",
    meta: "Native Android app",
    summary:
      "A small Android download manager written in Kotlin, built without extra dependencies.",
    stack: ["Kotlin", "Android"],
    url: "https://github.com/shrestharukesh1213/SimpleDownloader",
  },
  {
    title: "Book Website",
    tagline: "Book details in plain HTML and CSS.",
    meta: "Frontend practice, web",
    summary:
      "Static site presenting book information, built with pure HTML and CSS and hosted on GitHub Pages.",
    stack: ["HTML", "CSS"],
    url: "https://shrestharukesh1213.github.io/Basic-Website/",
  },
];

export const JOURNEY = [
  {
    phase: "Apr 2026 – Now",
    title: "Mobile Developer at Hello Service",
    text: "I maintain two apps and built a third. The work covers wallet recharge, bank transfers, and parcel management, using GetX and Riverpod over REST APIs. I also review code with the backend and QA teams.",
  },
  {
    phase: "Feb 2025 – Jun 2025",
    title: "Flutter Intern at Miraai Technologies",
    text: "I built MutualBook, a Flutter social app, and shipped features with REST integration, debugging, and Git code reviews alongside designers, backend engineers, and QA.",
  },
  {
    phase: "2020 – 2025",
    title: "B.Sc. CSIT, Kathford College",
    text: "Coursework covered data structures, algorithms, web design, databases, and AI, plus electives in e-commerce and cloud computing. Most of it was team-based.",
  },
];

export const SOCIALS = [
  { label: "GitHub", handle: "shrestharukesh1213", url: GITHUB_PROFILE },
  { label: "LinkedIn", handle: "Rukesh Shrestha", url: LINKEDIN_URL },
  { label: "Website", handle: "shrestharukesh1213.com.np", url: WEBSITE_URL },
  { label: "Email", handle: EMAIL, url: `mailto:${EMAIL}` },
];
