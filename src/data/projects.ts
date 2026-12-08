import vet1 from "../assets/images/vetiGo1.png";
import vet2 from "../assets/images/vetiGo2.png";
import vet3 from "../assets/images/vetiGo3.png";
import vet4 from "../assets/images/vetiGo4.png";
import vet5 from "../assets/images/vetiGo5.png";
import vet6 from "../assets/images/vetiGo6.png";
import vetMockup from "../assets/images/vetigo_mokup.png";

import bose1 from "../assets/images/bose1.png";
import bose2 from "../assets/images/bose2.png";
import bose3 from "../assets/images/bose3.png";
import boseMockup from "../assets/images/bose_mokup.png";

import gadgets1 from "../assets/images/niceGadgets1.png";
import gadgets2 from "../assets/images/niceGadgets2.png";
import gadgets3 from "../assets/images/niceGadgets3.png";
import gadgets4 from "../assets/images/niceGadgets4.png";
import gadgetsMockup from "../assets/images/gadgets_mokup.png";

import stitchwise1 from "../assets/images/StitchWise1.png";
import stitchwise2 from "../assets/images/StitchWise2.png";
import stitchwiseMockup from "../assets/images/stitchwise-mockup.png";

import tool1 from "../assets/images/webTool.png";


import { javaScriptIcon, typeScriptIcon, reactIcon, reduxIcon, tailwindIcon, axiosIcon, netlifyIcon, sassIcon, htmlIcon, cssIcon, daisyUIIcon, nodeJsIcon, viteIcon, formikIcon, mongodbIcon, mongooseIcon, expressIcon, githubIcon } from "./stack";

import type { ProjectProps } from "../types/projects";

export const projects: ProjectProps[] = [
  {
    index: 4,
    title: "StitchWise AI Sewing Assistant",
    description:
      "I built StitchWise to make it easier for me to use my Primera FY 811, turning its manual into clear answers with relevant diagrams for threading, setup, and troubleshooting.",
    fullDescription: {
      desc: "I own a Primera FY 811 and wanted an easier way to get help with it than searching through the manual. I built StitchWise to answer my questions about threading, setup, stitch selection, maintenance, and troubleshooting in clear language, with relevant manual diagrams shown alongside the instructions.",
      frontend:
        "Built with React, TypeScript, and Vite as a responsive chat interface. Deployed on Netlify.",
      backend:
        "Built with Node.js and Express. Uses OpenAI and manual retrieval to ground answers in the machine's PDF manual, then extracts cited diagrams for the chat. Deployed on Render.",
    },
    features: [
      {
        frontend: [
          "Manual-Grounded Chat: Ask questions about operating, threading, setup, stitch selection, maintenance, and troubleshooting the Primera FY 811.",
          "Inline Manual Diagrams: Display extracted manual diagrams beside the relevant answer text.",
          "Language-Aware Answers: Respond in the language of the latest user question.",
          "Responsive Interface: Use the chat on desktop and mobile screens.",
        ],
        backend: [
          "Retrieval-Augmented Generation: Retrieve relevant manual passages to ground responses in the Primera FY 811 documentation.",
          "Diagram Extraction: Extract and serve diagrams from cited PDF pages without displaying the surrounding page text.",
          "Origin-Restricted API: Configure CORS for the deployed Netlify frontend.",
        ],
        automation: [
          "Continuous Integration: Run lint, unit tests, and workspace builds in GitHub Actions.",
        ],
      },
    ],
    tech: [
      "TypeScript",
      "React",
      "Vite",
      "Node.js",
      "Express",
      "OpenAI API",
      "PDF parsing",
      "Netlify",
      "Render",
      "GitHub Actions",
      "pnpm",
    ],
    icons: [
      [typeScriptIcon, "TypeScript"],
      [reactIcon, "React"],
      [viteIcon, "Vite"],
      [nodeJsIcon, "Node.js"],
      [expressIcon, "Express"],
      [netlifyIcon, "Netlify"],
      [githubIcon, "GitHub Actions"],
    ],
    image: [stitchwise1, stitchwise2],
    mockup: stitchwiseMockup,
    demo: "https://stitchwise.netlify.app/",
    github: "https://github.com/darynazin/stealth_project",
  },
  {
    index: 0,
    title: "VetiGo — Team Project",
    description:
      "A full-stack veterinary platform that simplifies pet care through appointment booking, pet profile management, nearby veterinarian discovery, and AI-powered first-aid guidance for pet emergencies.",
    fullDescription: {
      desc: "VetiGo is a full-stack web application designed to make veterinary care more accessible. It enables pet owners to manage their pets' profiles, schedule veterinary appointments, discover nearby clinics, and access AI-assisted first-aid guidance when urgent situations arise.",
      frontend:
        "Developed with React, Vite, Tailwind CSS, and DaisyUI. Integrated Axios for API communication, Formik for form management, and Google Maps MarkerClusterer for interactive veterinarian discovery. Deployed on Netlify.",
      backend:
        "Developed with Node.js, Express, and MongoDB using Mongoose for data modeling. Integrated Firebase for file storage, OpenAI for AI-assisted support, Multer for file uploads, and JWT with bcryptjs for authentication and password security. Deployed on Render.",
    },
    features: [
      {
        frontend: [
          "Authentication and Access Control: Secure user authentication with role-specific experiences for pet owners and veterinarians.",
          "Pet Profile Management: Create, update, view, and delete pet profiles and their associated information.",
          "Appointment Management: Schedule, update, and cancel veterinary appointments.",
          "AI-Assisted Emergency Guidance: Access AI-generated first-aid information to help pet owners respond to potential emergencies.",
          "Veterinarian Discovery: Explore nearby veterinary services through an interactive Google Maps integration with marker clustering.",
          "Responsive User Interface: Access core platform functionality across desktop and mobile screen sizes.",
        ],
      },
      {
        backend: [
          "Authentication and Authorization: JWT-based authentication, password hashing with bcryptjs, session validation, and authorization middleware.",
          "File Upload and Storage: Handle user-uploaded files using Multer and Firebase.",
          "AI Integration: Connect the OpenAI Chat Completions API to provide AI-assisted emergency guidance.",
          "REST API Development: Support frontend functionality through structured API endpoints and server-side request handling.",
          "Database Management: Store and manage application data using MongoDB and Mongoose.",
        ],
      },
    ],
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Vite",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "DaisyUI",
      "Axios",
      "Formik",
      "Yup",
      "Google Maps",
      "Firebase",
      "OpenAI API",
      "JWT",
      "Netlify",
      "Render",
    ],
    icons: [
      [htmlIcon, "HTML"],
      [cssIcon, "CSS"],
      [javaScriptIcon, "JavaScript"],
      [viteIcon, "Vite"],
      [reactIcon, "React"],
      [mongodbIcon, "MongoDB"],
      [mongooseIcon, "Mongoose"],
      [tailwindIcon, "Tailwind CSS"],
      [daisyUIIcon, "DaisyUI"],
      [axiosIcon, "Axios"],
      [formikIcon, "Formik"],
      [netlifyIcon, "Netlify"],
    ],
    image: [vet1, vet4, vet2, vet3, vet5, vet6],
    mockup: vetMockup,
    demo: "https://vetigo.netlify.app/",
    github: "https://github.com/darynazin/VetiGo/blob/main/README.md",
  },
  {
    index: 1,
    title: "Nice Gadgets — Team Project",
    description:
      "A responsive e-commerce application for browsing and purchasing consumer electronics, featuring product discovery, detailed product pages, sorting and filtering, favorites, and shopping cart functionality.",
    fullDescription: {
      desc: "Nice Gadgets is an e-commerce web application built to deliver a streamlined online shopping experience. Users can explore a product catalog, refine results using filtering and sorting controls, view detailed product information, save favorite items, and manage their shopping cart through an intuitive, responsive interface.",
      frontend:
        "Developed with React, Redux, HTML, and SCSS, using Webpack for bundling. Implemented reusable interface components and centralized state management to support product browsing, favorites, and shopping cart interactions. Deployed on GitHub Pages.",
      backend:
        "Developed with Node.js and TypeScript, deployed on Railway.",
    },
    features: [
      {
        frontend: [
          "Product Catalog: Browse a structured collection of consumer electronics and access detailed product information.",
          "Filtering and Sorting: Refine product listings to make product discovery more efficient.",
          "Favorites Management: Save and revisit preferred products.",
          "Shopping Cart: Add products to the cart and manage selected items.",
          "State Management: Use Redux to coordinate application state across interactive shopping features.",
          "Responsive Design: Provide a consistent browsing experience across different screen sizes.",
        ],
        backend: [
          "Developed a RESTful API for an online electronics store featuring phones and tablets.",
          "Implemented endpoints to retrieve product collections and detailed product information by ID.",
          "Added product sorting by price, newest arrivals, and alphabetical order.",
          "Implemented pagination with configurable page numbers and page sizes.",
          "Created endpoints to retrieve products with the biggest discounts.",
          "Added endpoints to retrieve the total number of phones and tablets.",
          "Designed consistent API routes to support dynamic product listings, product detail pages, and discounted product sections."
        ],
      },
    ],
    tech: [
      "React",
      "Redux",
      "TypeScript",
      "Node.js",
      "HTML",
      "SCSS",
      "Webpack",
      "GitHub Pages",
      "Railway",
    ],
    icons: [
      [reactIcon, "React"],
      [nodeJsIcon, "Node.js"],
      [typeScriptIcon, "TypeScript"],
      [reduxIcon, "Redux"],
      [htmlIcon, "HTML"],
    ],
    image: [gadgets1, gadgets2, gadgets3, gadgets4],
    mockup: gadgetsMockup,
    demo: "https://daryna-z.github.io/product_catalog",
    github:
      "https://github.com/orgs/fe-oct22-wonder-devs/repositories",
  },
  {
    index: 2,
    title: "BOSE",
    description:
      "A responsive landing page inspired by BOSE's premium digital brand experience, combining a clean visual hierarchy, carefully structured layouts, and responsive styling.",
    fullDescription: {
      desc: "This project recreates the visual experience of a BOSE-inspired product landing page, with an emphasis on modern layout techniques. The implementation focuses on translating a premium brand aesthetic into a accessible web interface.",
      frontend:
        "Developed using semantic HTML, SCSS, and the BEM naming methodology to create a modular, organized, and maintainable stylesheet architecture. Deployed on GitHub Pages.",
    },
    features: [
      {
        frontend: [
          "Responsive Layout: Adapt the page structure to different viewport sizes and devices.",
        ],
      },
    ],
    tech: ["HTML", "CSS", "SCSS", "BEM", "GitHub Pages"],
    icons: [
      [sassIcon, "SCSS"],
      [htmlIcon, "HTML"],
      [cssIcon, "CSS"],
    ],
    image: [bose1, bose2, bose3],
    mockup: boseMockup,
    demo: "https://daryna-z.github.io/BOSE-landing/",
    github: "https://github.com/daryna-z/BOSE-landing",
  },
  {
    index: 3,
    title: "Visual Monitor — Website Visual Regression Tool",
    description: 
    "Independently developed a tool for Lichtline GmbH’s website to detect visual changes and streamline regression testing when updating reusable website modules. Helped verify that module updates remained visually consistent across pages.",
    fullDescription: {
      desc:
        "Developed to streamline regression testing when updating reusable website modules. The tool helped verify module changes remained consistent across pages where the same components were used in different contexts, reducing manual testing effort and making it easier to identify issues.",
      automation:
        "Developed with TypeScript, Playwright, and Node.js, using Chromium for browser automation. Integrated Pixelmatch for pixel-level image comparison and PNGJS for image processing. Stabilizes screenshots by removing cookie overlays, disabling animations, and masking video players.",
    },
    features: [
      {
        automation: [
          "Multi-Page Monitoring: Automatically capture and compare full-page screenshots across 24 configured website pages.",
          "Automatic Baseline Creation: Generate reference screenshots when a page does not yet have a saved baseline.",
          "Visual Difference Detection: Compare screenshots using configurable color sensitivity and changed-pixel thresholds.",
          "Highlighted Difference Images: Save updated screenshots alongside images highlighting detected pixel differences.",
          "Screenshot Stabilization: Remove cookie and consent overlays and disable animations and transitions before capture.",
          "Video Masking: Exclude video players, controls, and loading indicators from comparisons to reduce inconsistent results.",
          "Dimension Change Detection: Identify screenshot size changes and save a separate visual indicator.",
          "Non-Blocking Visual Checks: Record visual differences without failing the test or stopping subsequent page comparisons.",
          "Timestamped Results: Preserve detected changes with page names and timestamps for later review.",
          "Cleanup Command: Clear generated change images while preserving baseline screenshots.",
        ],
      },
    ],
    tech: [
      "TypeScript",
      "Playwright",
      "Node.js",
      "Chromium",
      "Pixelmatch",
      "PNGJS",
    ],
    icons: [
      [nodeJsIcon, "Node.js"],
      [typeScriptIcon, "TypeScript"],
    ],
    image: [tool1],
    mockup: tool1,
    github: "https://github.com/darynazin/Visual-Monitor",
  },
];