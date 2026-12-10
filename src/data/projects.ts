import type { Project } from "../types";

export const projects: Project[] = [
  // Ngano Secondary School Project
  {
    id: "ngano-school",

    title: "Ngano Secondary School Website",

    category: "Website",

    status: "completed",

    shortDescription:
      "A responsive school website developed to establish an online presence and make important school information accessible to visitors.",

    problem:
      "The school needed a central online presence where visitors could learn about the institution and access important school information and updates.",

    solution:
      "I designed and developed a school website and published the project through GitHub, connecting it to the school's custom .sc.ke domain.",

    outcome:
      "The school now has a publicly accessible website at nganosecondary.sc.ke.",

    features: [
      "School information and key pages",

      "News and events sections",

      "Responsive layouts for different screen sizes",

      "Custom domain configuration",
    ],

    technologies: ["HTML5", "CSS3", "JavaScript"],

    image: {
      src: "/projects/ngano-school.webp",
      alt: "Homepage screenshot of Ngano Secondary School website",
    },

    liveUrl: "https://nganosecondary.sc.ke",
    githubUrl: "https://github.com/munyuaW/ngano_sec",

    featured: true,

    learnings: [
      "Building a website for a real organization.",

      "Publishing a project through GitHub.",

      "Connecting a custom domain to a deployed website.",

      "Organizing information to improve website usability.",
    ],
  },

  // Chef Claude Project
  {
    id: "chef-claude",

    title: "Chef Claude",

    category: "Web Application",

    status: "in-progress",

    shortDescription:
      "A recipe recommendation application that helps users discover meal ideas based on ingredients they have available.",

    problem:
      "People sometimes have ingredients available but struggle to decide what meals they can prepare with them.",

    solution:
      "The application allows users to enter available ingredients and explore recipe recommendations.",

    features: [
      "Ingredient input",

      "Dynamic ingredient lists",

      "Recipe recommendation interface",
    ],

    technologies: ["React", "JavaScript", "Tailwind CSS"],

    featured: false,

    learnings: [
      "Managing application state in React.",

      "Building reusable components.",

      "Working with external APIs.",
    ],
  },

  // S&R Motors Project
  {
    id: "car-broker-website",

    title: "S&R Motors",

    category: "Website",

    status: "completed",

    shortDescription:
      "A website for a car brokerage firm to showcase their inventory and services.",
    problem:
      "The car brokerage needed a modern online presence to display their vehicle inventory and attract potential customers.",

    solution:
      "I developed a responsive website that highlights the available vehicles and provides information about the brokerage's services.",

    outcome:
      "The website effectively showcases the car inventory and improves the brokerage's online visibility.",

    features: [
      "Vehicle listings with images and details",

      "Search and filtering options",

      "Contact information and inquiry forms",
    ],

    technologies: ["HTML5", "CSS3", "JavaScript"],

    image: {
      src: "/projects/car-broker.webp",
      alt: "Homepage screenshot of S&R Motors website",
    },

    liveUrl: "https://srmotors.netlify.app",
    githubUrl: "https://github.com/munyuaW/car-broker-landing-page",
    featured: true,

    learnings: [
      "Designing a user-friendly interface for displaying vehicle information.",
      "Implementing search and filtering functionality.",
      "Creating a responsive layout for different screen sizes.",
    ],
  },

  // Pomodoro Timer Project
  {
    id: "pomodoro-timer",

    title: "Pomodoro Timer",

    category: "Web Application",

    status: "completed",

    shortDescription:
      "A simple Pomodoro timer application to help users manage their time and improve productivity.",

    problem:
      "Many people struggle with time management and productivity, and a Pomodoro timer can help them stay focused and organized.",

    solution:
      "I developed a Pomodoro timer application that allows users to set work and break intervals, track their progress, and stay focused on tasks.",

    outcome:
      "The Pomodoro timer application helps users manage their time effectively and improve productivity.",

    features: [
      "Focus/Short Break/Long Break modes",
      "Start/Pause, Reset, and Skip controls",
      "Automatic cycle switching based on completed focus sessions",
      "Circular progress ring that updates every second",
      "Audio reminders (alarm) with volume slider",
      "Responsive layout for desktop and mobile",
    ],

    technologies: ["HTML5", "CSS3", "JavaScript"],

    image: {
      src: "/projects/pomodoro-timer.webp",
      alt: "Screenshot of Pomodoro Timer application",
    },

    liveUrl: "https://munyuaw.github.io/pomodoro-timer",
    githubUrl: "https://github.com/munyuaW/pomodoro-timer",

    featured: false,

    learnings: [
      "DOM manipulation and event handling in JavaScript.",
      "State management and timer logic implementation.",
      "Working with the Web Audio API to create alarm tones",
      "Responsive UI design using flexible units and media queries.",
      "Implementing a circular progress ring using SVG and CSS animations.",
    ],
  },

  // React+Typescript+Tailwind TODO App Project
  {
    id: "react-todo-app",

    title: "React TODO App",

    category: "Web Application",

    status: "completed",

    shortDescription:
      "A simple TODO application built with React, TypeScript, and Tailwind CSS.",

    problem:
      "Many people need a simple and efficient way to manage their tasks and stay organized.",

    solution:
      "I developed a TODO application using React, TypeScript, and Tailwind CSS to provide a modern and efficient way to manage tasks.",

    outcome:
      "The TODO application helps users organize their tasks effectively and provides a clean, responsive user interface.",

    features: [
      "Add, edit, and delete tasks",
      "Mark tasks as complete",
      "Responsive layout for desktop and mobile",
    ],

    technologies: ["React", "TypeScript", "Tailwind CSS"],

    image: {
      src: "/projects/react-todo.webp",
      alt: "Screenshot of React TODO App",
    },

    liveUrl: "https://munyuaw.github.io/React-ToDo/",
    githubUrl: "https://github.com/munyuaW/React-ToDo",

    featured: false,

    learnings: [
      "Building a React application with TypeScript for type safety.",
      "Styling components with Tailwind CSS for a consistent design system.",
      "Managing state in React applications.",
      "Implementing responsive design principles.",
    ],
  },
];
