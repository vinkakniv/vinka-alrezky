import React, { useState, useEffect } from "react";
import Image, { StaticImageData } from "next/image";
import { AiFillGithub, AiOutlineLink, AiOutlineYoutube, AiOutlineClose } from "react-icons/ai";
import { SiFigma, SiNetlify } from "react-icons/si";

import bookmate from "../public/bookmate.png";
import bukuid from "../public/bukuid.jpg";
import pacilflix from "../public/pacilflix.png";
import compnetcase from "../public/compnetcase.png";
import heartogether from "../public/heartogether.png";
import pantautular from "../public/pantautular.png";
import leci from "../public/leci.png";
import kripto from "../public/kripto.png";

type ProjectCategory = "All" | "Full-Stack" | "Security & Systems" | "UI/UX";

interface ProjectLink {
  icon: React.ReactNode;
  text: string;
  href: string;
}

interface ProjectItem {
  id: string;
  image: StaticImageData;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  details: string;
  highlights: string[];
  stack: string[];
  links: ProjectLink[];
}

const CATEGORIES: ProjectCategory[] = ["All", "Full-Stack", "Security & Systems", "UI/UX"];

const PROJECTS: ProjectItem[] = [
  {
    id: "pantautular",
    image: pantautular,
    title: "PantauTular",
    subtitle: "Infectious disease monitoring platform built with BRIN",
    category: "Full-Stack",
    featured: true,
    details:
      "An infectious disease monitoring platform developed in collaboration with BRIN (Badan Riset dan Inovasi Nasional) to visualize and track disease data across Indonesia.",
    highlights: [
      "Full-stack feature development",
      "Product ownership and Scrum sprint management",
      "Stakeholder collaboration with BRIN",
    ],
    stack: ["Next.js", "Django", "PostgreSQL", "Scrum"],
    links: [
      { icon: <SiNetlify className="text-base" />, text: "Live Demo", href: "https://pantautular.netlify.app/" },
      { icon: <AiFillGithub className="text-base" />, text: "Source Code", href: "https://github.com/PPL-BRIN" },
    ],
  },
  {
    id: "kripto",
    image: kripto,
    title: "Cryptographic File Security",
    subtitle: "File encryption with RSA-OAEP and SHA-256 verification",
    category: "Security & Systems",
    details:
      "A secure file encryption and decryption application implementing RSA with OAEP padding, SHA-256 hashing, and a user-friendly GUI.",
    highlights: [
      "RSA encryption and decryption with OAEP padding",
      "SHA-256 hashing for integrity verification",
      "Graphical interface for key and file workflows",
    ],
    stack: ["Python", "RSA-OAEP", "SHA-256"],
    links: [
      { icon: <AiFillGithub className="text-base" />, text: "Source Code", href: "https://github.com/vinkakniv/tk-kripto" },
    ],
  },
  {
    id: "leci",
    image: leci,
    title: "LeCI",
    subtitle: "Secure vehicle rental app following OWASP standards",
    category: "Security & Systems",
    details:
      "A secure vehicle rental application with integrated authentication and authorization mechanisms aligned with OWASP security standards.",
    highlights: [
      "Authentication and role-based authorization",
      "OWASP-aligned vulnerability mitigations",
      "Vehicle rental booking and management flow",
    ],
    stack: ["Next.js", "TypeScript", "OWASP"],
    links: [
      { icon: <AiOutlineLink className="text-base" />, text: "Visit Website", href: "https://kelompok-22-leci-fe.pkpl.cs.ui.ac.id/" },
    ],
  },
  {
    id: "bookmate",
    image: bookmate,
    title: "BookMate",
    subtitle: "Book-based matchmaking platform on web and mobile",
    category: "Full-Stack",
    details:
      "Matchmaking application connecting users based on shared book preferences, developed across Django web and Flutter mobile.",
    highlights: [
      "Web platform built with Django",
      "Cross-platform mobile app built with Flutter",
      "Preference-based user matching",
    ],
    stack: ["Django", "Flutter", "Python"],
    links: [
      { icon: <AiOutlineYoutube className="text-base" />, text: "Promo Video", href: "https://youtu.be/PH2QZHv4Ocw?si=6S5Cn9NO_8JFUP-P" },
      { icon: <AiFillGithub className="text-base" />, text: "Mobile Repo", href: "https://github.com/PBP-A12/bookmate-finals" },
      { icon: <AiFillGithub className="text-base" />, text: "Web Repo", href: "https://github.com/PBP-A12/bookmate-midterm" },
    ],
  },
  {
    id: "bukuid",
    image: bukuid,
    title: "Buku.ID",
    subtitle: "Book e-commerce built with Spring Boot and GCP",
    category: "Full-Stack",
    details:
      "E-commerce platform built with Spring Boot and Google Cloud Platform, implementing cart and checkout functionalities with software design patterns.",
    highlights: [
      "Cart and checkout service implementation",
      "Applied software design patterns",
      "Deployed on Google Cloud Platform",
    ],
    stack: ["Java", "Spring Boot", "GCP"],
    links: [
      { icon: <AiFillGithub className="text-base" />, text: "Source Code", href: "https://github.com/TK-Advance-Programming-A7" },
    ],
  },
  {
    id: "heartogether",
    image: heartogether,
    title: "HearTogether",
    subtitle: "Communication prototype for hearing-impaired users",
    category: "UI/UX",
    details:
      "Prototyping project focused on hearing-impaired communication, backed by user research and high-clarity Figma interfaces.",
    highlights: [
      "User research and empathy mapping",
      "Interactive Figma prototype",
    ],
    stack: ["Figma", "User Research", "Prototyping"],
    links: [
      { icon: <SiFigma className="text-base" />, text: "View Prototype", href: "https://ristek.link/HearTogetherPrototype" },
    ],
  },
  {
    id: "pacilflix",
    image: pacilflix,
    title: "PacilFlix",
    subtitle: "Movie app powered by Django and advanced PostgreSQL",
    category: "Full-Stack",
    details:
      "Web application for PostgreSQL database interaction using Django, focused on complex SQL queries, triggers, and CRUD operations.",
    highlights: [
      "Complex SQL queries and relational schema design",
      "PostgreSQL triggers and stored procedures",
    ],
    stack: ["Django", "PostgreSQL", "SQL"],
    links: [
      { icon: <AiFillGithub className="text-base" />, text: "Source Code", href: "https://github.com/BASDAT-F12/F12-PacilFlix" },
    ],
  },
  {
    id: "compnetcase",
    image: compnetcase,
    title: "Network Infrastructure",
    subtitle: "Enterprise network topology case study for Amartha",
    category: "Security & Systems",
    details:
      "Comprehensive network infrastructure case study designed for PT. Amartha Mikro Fintek, covering network topology and implementation strategies.",
    highlights: [
      "Enterprise network topology design",
      "Segmentation and rollout strategy",
    ],
    stack: ["Networking", "Topology", "System Design"],
    links: [
      { icon: <AiOutlineLink className="text-base" />, text: "Case Study", href: "https://ristek.link/CompnetCaseStudyAmartha" },
    ],
  },
];

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!activeProject) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeProject]);

  const visibleProjects = PROJECTS.filter(
    (p) => selectedCategory === "All" || p.category === selectedCategory
  );

  return (
    <div className="py-10 md:py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 md:mb-10">
        <h2 className="font-semibold text-3xl md:text-4xl text-black dark:text-white">
          Projects
        </h2>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "bg-surface dark:bg-white/10 text-dark-grey dark:text-gray-300 hover:text-black dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Apple-style Large Showcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
        {visibleProjects.map((project) => {
          const isWide = project.featured && selectedCategory === "All";
          return (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => setActiveProject(project)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setActiveProject(project);
                }
              }}
              aria-label={`View ${project.title} details`}
              className={`${
                isWide ? "md:col-span-2" : ""
              } bg-surface dark:bg-[#161617] rounded-2xl overflow-hidden transition-transform duration-300 hover:scale-[1.015] h-[360px] sm:h-[400px] md:h-[420px] flex flex-col cursor-pointer group border border-black/[0.04] dark:border-white/[0.08]`}
            >
              <div className="p-6 md:p-7">
                <div className="flex items-baseline justify-between gap-4 mb-1.5">
                  <h3 className="text-2xl md:text-3xl font-semibold tracking-tight text-black dark:text-white">
                    {project.title}
                  </h3>
                  <span className="text-xs md:text-sm text-dark-grey dark:text-gray-400 shrink-0">
                    {project.category}
                  </span>
                </div>
                <p className="text-sm text-dark-grey dark:text-gray-400">
                  {project.subtitle}
                </p>
              </div>

              <div className="mt-auto px-6 md:px-8 flex-1 relative overflow-hidden">
                <div
                  className={`relative w-full h-full rounded-t-xl overflow-hidden shadow-md ${
                    isWide ? "max-w-3xl mx-auto" : ""
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="bg-white dark:bg-[#161617] rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-black/10 dark:border-white/10 animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full aspect-[16/9] bg-surface dark:bg-black overflow-hidden">
              <Image
                src={activeProject.image}
                alt={activeProject.title}
                fill
                className="object-cover"
              />
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-colors"
              >
                <AiOutlineClose className="text-base" />
              </button>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex items-baseline justify-between gap-4 mb-1">
                <h3
                  id="project-modal-title"
                  className="text-2xl md:text-3xl font-semibold text-black dark:text-white"
                >
                  {activeProject.title}
                </h3>
                <span className="text-xs text-dark-grey dark:text-gray-400">
                  {activeProject.category}
                </span>
              </div>

              <p className="text-sm text-dark-grey dark:text-gray-400 mb-5">
                {activeProject.subtitle}
              </p>

              <p className="text-[15px] leading-relaxed text-black/85 dark:text-gray-300 mb-6">
                {activeProject.details}
              </p>

              <ul className="space-y-1.5 mb-6 list-disc pl-5 text-sm text-black/80 dark:text-gray-300">
                {activeProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2 mb-6">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs font-medium bg-surface dark:bg-white/10 text-black dark:text-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200 dark:border-white/10">
                {activeProject.links.map((link) => (
                  <a
                    key={link.text}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-black text-white dark:bg-white dark:text-black border border-transparent hover:bg-white hover:text-black hover:border-black dark:hover:bg-black dark:hover:text-white dark:hover:border-white transition-colors"
                  >
                    {link.icon}
                    <span>{link.text}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
