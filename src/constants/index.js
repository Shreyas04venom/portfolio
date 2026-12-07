import { px } from "framer-motion";
import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  starbucks,
  tesla,
  shopify,
  yugayatra,
  silent_classrooms,
  taxwise_ai,
  rag_ai,
  curastyl,
  sujata_deshmukh,
  joshua_michael,
  veer_bhadrarao,
  threejs,
} from "../assets";
import { interleaveAttributes } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Web Developer",
    icon: web,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Content Creator",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Three JS",
    icon: threejs,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Intermediate Drawing Exam",
    company_name: "MIDE",
    icon: starbucks,
    iconBg: "#A2E4F5",
    date: "Nov 2019",
    points: [
      "🎨 In 7th grade, I achieved an A grade in the Intermediate Drawing Exam, a recognition of my progress and skill refinement in drawing and design.",
      "This milestone strengthened my ability to combine creativity with discipline, a quality I continue to apply in my engineering studies and projects today.",
      "These exams are more advanced and require more complex skills.",
      "I achieve an A grade in the Intermediate Drawing Examination are awarded 15 additional marks.",
    ],
  },
  
  {
    title: "NCC 'A' Certificate Achievement",
    company_name: "National Cadet Corps",
    icon: tesla,
    iconBg: "#FFFFFF",
    date: "Jan 2021 ",
    points: [
      "🚢 During my school years, I had the privilege of training with the National Cadet Corps (NCC) under the 1 Mah Naval Unit, NCC Mumbai-B, representing New English School, Vasai.",
      "In 2021, I successfully earned the prestigious 'A' Certificate with Grade A, awarded by the Ministry of Defence, Government of India.",
      "This experience instilled in me valuable qualities such as discipline, leadership, teamwork, and a commitment to excellence.",
      "As an NCC Cadet, I gained exposure to essential skills in time management, responsibility, and resilience—qualities I now actively apply in my academic and professional pursuits as a engineering student.",
      "I am proud of this accomplishment and remain inspired to carry forward the principles of NCC throughout my career.",
    ],
  },
  
  {
    title: "INSPIRE Awards MANAK Competition",
    company_name: "Inspire-Manak",
    icon: meta,
    iconBg: "#FFFFFF",
    date: "Feb 2021",
    points: [
      "I am thrilled to share my experience in the INSPIRE Awards – MANAK Competition, a national initiative by the Department of Science & Technology (DST) and the National Innovation Foundation (NIF). The program promotes creativity and innovation among students by encouraging them to develop ideas that address real-world challenges.",
      "My journey began with the idea of 'The Two-Way Tweezer', a tool designed to safely lift heavy and hot pots, solving a common household issue. This innovative concept was recognized at the Taluka Level, and after refining my presentation and idea, I advanced to the District Level. These stages helped me understand the fundamentals of idea validation and taught me how to present my solution effectively to a panel of judges.",
      "At the State-Level Practice Camp in Gujarat, I worked under the guidance of experienced mentors to improve my project's prototype and align it with real-world needs.This stage was a game-changer for me as I learned Prototype Development, Business Thinking, Presentation Skills, etc ",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
  
  {
    title: "Certified in Computerised Accounting with GST ",
    company_name: "Tally",
    icon: shopify,
    iconBg: "#005D8C",
    date: "July 2022 ",
    points: [
      "💼 In July 2022, I successfully completed the Computerised Accounting with GST course, earning an 'A' grade from CompuSkill Pvt. Ltd., an ISO 9001:2015 certified company",
      "This certification equipped me with practical knowledge in accounting principles, GST compliance, and Tally software, widely used in the industry.",
      "This accomplishment highlights my ability to work with financial data, tax regulations, and accounting software, adding a strong technical and analytical skillset to my engineering profile.",
      "I look forward to applying these skills in projects that require a blend of technical expertise and financial acumen.",
    ],
  },
  {
    title: "Software Engineer Intern",
    company_name: "YugaYatra Retail (OPC) Private Ltd",
    icon: yugayatra,
    iconBg: "#FFFFFF",
    date: "Apr 2026 - Jun 2026",
    points: [
      "Collaborated remotely with the YugaYatra team on the development, testing, and evaluation of a matrimonial platform project.",
      "Conducted end-to-end platform testing across trial and deployment phases—identifying bugs, reporting usability issues, and validating application features.",
      "Performed competitor analysis of leading matrimonial platforms and suggested feature enhancements, workflow improvements, and UI/UX recommendations.",
      "Leveraged AI-powered tools to research product ideas, analyze user requirements, and contribute to discussions on user onboarding, authentication workflows, and payment processes.",
      "Completed the 3-month internship program (Intern ID: 280400749) and continue to support the project with product feedback, testing, and feature improvement suggestions.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "Shreyas puts genuine effort into his Computer Engineering projects. In his third year, his habit of turning ideas into clean, working applications really stands out.",
    name: "Sujata Deshmukh",
    designation: "HOD",
    company: "CE",
    image: sujata_deshmukh,
  },
  {
    testimonial:
      "Shreyas has strong Python fundamentals and a practical mindset. He asks thoughtful questions in class and backs them up by building real projects on his own.",
    name: "Joshua Micheal",
    designation: "Teacher",
    company: "Python",
    image: joshua_michael,
  },
  {
    testimonial:
      "As a third-year engineering student, Shreyas balances technical logic with good design sense. He cares about layout, usability, and making interfaces easy to follow.",
    name: "Veer Bhadrarao",
    designation: "Teacher",
    company: "Design",
    image: veer_bhadrarao,
  },
];

const projects = [
  {
    name: "Silent Classrooms",
    subtitle: "AI Inclusive Classroom Assistant",
    description:
      "Silent Classrooms is an AI-powered web application designed to make classroom learning accessible and effective for students with hearing impairments through real-time captioning, sign language translation, and intelligent concept summarization.",
    tags: [
      {
        name: "GEMINI API",
        color: "blue-text-gradient",
      },
      {
        name: "PSE",
        color: "green-text-gradient",
      },
      {
        name: "YOUTUBE DATA API",
        color: "pink-text-gradient",
      },
    ],
    image: silent_classrooms,
    source_code_link: "https://github.com/Shreyas04venom/silence-classroom.git",
    live_link: "https://silence-classroom.agnidev.me",
  },
  {
    name: "RAG AI — AgniDev",
    subtitle: "Retrieval-Augmented Generation AI System",
    description:
      "An AI knowledge assistant that combines document retrieval with LLM generation to provide context-aware and reliable answers from a custom knowledge base.",
    tags: [
      {
        name: "RAG",
        color: "blue-text-gradient",
      },
      {
        name: "LLMs",
        color: "green-text-gradient",
      },
      {
        name: "Vector Database",
        color: "pink-text-gradient",
      },
      {
        name: "Embeddings",
        color: "orange-text-gradient",
      },
      {
        name: "React/Next.js",
        color: "blue-text-gradient",
      },
    ],
    image: rag_ai,
    source_code_link: "https://github.com/Shreyas04venom",
    live_link: "https://rag-agnidev.vercel.app",
  },
  {
    name: "Curastyl",
    subtitle: "AI Knowledge & Decision Platform",
    description:
      "Curastyl is an AI-powered enterprise platform that centralizes organizational knowledge and enhances decision-making through intelligent search, decision tracking, and expert discovery with scalable full-stack workflows.",
    tags: [
      {
        name: "Edge Functions",
        color: "blue-text-gradient",
      },
      {
        name: "SUPABASE",
        color: "green-text-gradient",
      },
      {
        name: "GEMINI API",
        color: "pink-text-gradient",
      },
    ],
    image: curastyl,
    source_code_link: "https://github.com/Shreyas04venom/curastyl-pitchX-VCET.git",
    live_link: "https://curastyl-vcet.vercel.app",
  },
  {
    name: "Taxwise AI",
    subtitle: "Conversational Tax & GST Assistant",
    description:
      "Tax-Wise AI is an interactive chatbot that simplifies taxation concepts, provides instant tax answers, and breaks down complex financial topics for students and beginners.",
    tags: [
      {
        name: "OCR",
        color: "blue-text-gradient",
      },
      {
        name: "OpenAI API",
        color: "green-text-gradient",
      },
      {
        name: "SUPABASE",
        color: "pink-text-gradient",
      },
    ],
    image: taxwise_ai,
    source_code_link: "https://github.com/Shreyas04venom/taxwise.git",
    live_link: "https://github.com/Shreyas04venom/taxwise.git",
  },
];

export { services, technologies, experiences, testimonials, projects };
