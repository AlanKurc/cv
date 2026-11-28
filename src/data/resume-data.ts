import type { ResumeData } from "@/lib/types";
import avatar from "./avatar.jpeg";

export const RESUME_DATA: ResumeData = {
  name: "Alan Luis Kurc",
  location: "Buenos Aires, Argentina",
  locationLink: "https://www.google.com/maps/place/Buenos+Aires",
  about: "Software Engineer at Mercado Libre.",
  summary:
    "I live in Buenos Aires, Argentina. I have an associate's degree in multimedia design and have taken many courses in software engineering. I enjoy playing basketball, exploring new places while traveling, taking photos, watch F1 and 3D printing. I consider myself a very calm person, but also competitive.",
  avatar,
  siteUrl: "https://cv.alankurc.art",
  personalWebsiteUrl: "https://alankurc.art",
  contact: {
    email: "im.alan.kurc@gmail.com",
    tel: "+5491134701997",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/alankurc",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/alan-kurc/",
        icon: "linkedin",
      },
    ],
  },
  education: [
    {
      school: "Universidad Tecnológica Nacional FRGP",
      degree: "Técnico Superior en Programación",
      start: "Jan 2021",
      end: "Jul 2021",
    },
    {
      school: "Escuela de Arte Multimedial Da Vinci",
      degree: "Técnico Superior en Diseño Multimedial",
      start: "2017",
      end: "2021",
    },
    {
      school: "Colegio Nuestra Señora de La Paz",
      degree: "Bachelor Social Science",
      start: "2009",
      end: "2014",
    },
  ],
  courses: [
    {
      school: "Centro de E-Learning UTN FRBA",
      degree: "DevOps, integración y agilidad continua",
      start: "2026",
      end: "2026",
    },
    {
      school: "Centro de E-Learning UTN FRBA",
      degree: "Diplomatura en Programación Web Full Stack con React Js",
      start: "2020",
      end: "2021",
    },
    {
      school: "Centro de E-Learning UTN FRBA",
      degree: "Web Developer Advanced",
      start: "2020",
      end: "2020",
    },
    {
      school: "University of California, Irvine - Coursera",
      degree: "English Grammar and Punctuation",
      start: "Oct 2020",
      end: "Oct 2020",
    },
    {
      school: "Instituto Argentino de Computación",
      degree: "Web Design",
      start: "2013",
      end: "2013",
    },
  ],
  work: [
    {
      company: "Mercado Libre",
      link: "https://www.mercadolibre.com",
      badges: [
        "TypeScript",
        "React",
        "Node.js",
        "Jest",
        "LTP",
        "AI Engineering",
      ],
      title: "Software Engineer",
      start: "Apr 2022",
      end: null,
      description:
        "Mercado Libre is the largest e-commerce ecosystem in Latin America. Working in the Inbound Shipments team (specifically user shipments to warehouses).",
      highlights: [
        "Work in the frontend team with TypeScript, React, and Node.js",
        "Perform unit tests with React Testing Library and Jest, maintaining at least 90% coverage for production deployment",
      ],
    },
    {
      company: "Escuela de Arte Multimedial Da Vinci",
      link: "https://davinci.edu.ar",
      badges: ["HTML/CSS", "Bootstrap 5", "jQuery", "Web Hosting"],
      title: "Teacher",
      start: "Mar 2022",
      end: "Dec 2022",
      description:
        "Taught web programming for the Multimedia Design degree, covering HTML, CSS, Bootstrap, jQuery, and website deployment to hosting.",
      highlights: [
        "Development logics (HTML & CSS)",
        "Web Design & Development (HTML | CSS & Bootstrap 5 | jQuery | Hosting)",
      ],
    },
    {
      company: "ESET Latinoamérica",
      link: "https://www.eset.com/latam/",
      badges: [
        "HTML/CSS",
        "Bootstrap 4",
        "PHP/Magento",
        "Laravel",
        "TYPO3",
        "jQuery",
      ],
      title: "Full-stack Developer",
      start: "May 2021",
      end: "Apr 2022",
      description:
        "Managed and updated corporate websites and e-stores across the LATAM region, implementing ongoing platform improvements.",
      highlights: [
        "Managed and updated corporate site and e-store for the entire LATAM region",
        "Communicated daily with teams in Brazil and Slovakia headquarters to align global improvements",
      ],
    },
    {
      company: "No Limits Design",
      link: "https://nolimitsdesign.com",
      badges: ["HTML/CSS", "Bootstrap 4", "PHP", "MySQL", "WordPress"],
      title: "Frontend Developer",
      start: "Mar 2019",
      end: "May 2021",
      description:
        "Managed websites, responsive cross-browser email layouts, and newsletters alongside Bureau Creativo for high-profile clients.",
      highlights: [
        "Managed websites and newsletters for American Express Corporate, Palladium Hoteles, and Banco Galicia",
        "Built responsive cross-browser email layouts and motion graphics for clients including Ferro Carril Oeste, Brisa, and Edenor",
      ],
    },
  ],
  skills: [
    "ReactJS",
    "TypeScript",
    "NodeJS",
    "NextJS",
    "React Native",
    "IA / LLM / RAG",
    "PHP",
    "HTML/CSS",
    "MySQL",
    "Unity C#",
    "WordPress",
    "Figma",
    "Adobe Creative Cloud",
    "Google Apps",
  ],
  projects: [
    {
      title: "Radio BRM",
      techStack: ["React Native", "Typescript"],
      description: "Mobile app for a streaming radio",
      link: "https://play.google.com/store/apps/details?id=com.borderetro.radio",
    },
    {
      title: "Genzo",
      techStack: ["NextJs", "Typescript", "MySQL", "PHP"],
      description: "Catering equipment supplier",
      link: "https://genzo.com.ar/",
    },
    {
      title: "Spectra Technologies",
      techStack: ["HTML/CSS", "MySQL", "PHP"],
      description: "Real-time GPS for competitive race cars",
      link: "https://www.spectra-tec.com/",
    },
    {
      title: "The Football Management Institute - Madrid",
      techStack: ["React", "SCSS", "PHP"],
      description:
        "Official website and platform for The Football Management Institute Madrid.",
      link: "https://www.thefmimadrid.com/",
    },
    {
      title: "HUTCH",
      techStack: ["React", "SCSS", "PHP", "LESS"],
      description:
        "Digital web experience for design, modular architecture, and construction studio.",
      link: "https://hutch.com.ar/",
    },
    {
      title: "Festival de Caminatas",
      techStack: ["HTML/CSS", "JavaScript", "Mapbox"],
      description:
        "Interactive urban walking festival website with custom route maps.",
      link: "https://festivaldecaminatas.com.ar/caminatas/",
    },
  ],
};

export const SECTION_TITLES = {
  summary: "About",
  work: "Work Experience",
  education: "Education",
  courses: "Courses",
  skills: "Skills",
  projects: "Side projects",
} satisfies Partial<Record<keyof ResumeData, string>>;
