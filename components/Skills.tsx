import React from "react";
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiRust,
  SiHtml5,
  SiTailwindcss,
  SiReact,
  SiNextdotjs,
  SiDjango,
  SiFlutter,
  SiSpringboot,
  SiExpress,
  SiPostgresql,
  SiGit,
  SiPostman,
  SiAmazonaws,
  SiGooglecloud,
  SiFigma,
  SiJira,
  SiNotion,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

const ROW_ONE = [
  { name: "Java", icon: <FaJava className="text-red-500" /> },
  { name: "Python", icon: <SiPython className="text-blue-500" /> },
  { name: "JavaScript", icon: <SiJavascript className="text-yellow-500" /> },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-600" /> },
  { name: "Rust", icon: <SiRust className="text-orange-500" /> },
  { name: "React", icon: <SiReact className="text-sky-500" /> },
  { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-white" /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
  { name: "HTML5", icon: <SiHtml5 className="text-orange-500" /> },
  { name: "Flutter", icon: <SiFlutter className="text-blue-500" /> },
];

const ROW_TWO = [
  { name: "Django", icon: <SiDjango className="text-emerald-700 dark:text-emerald-400" /> },
  { name: "Spring Boot", icon: <SiSpringboot className="text-green-500" /> },
  { name: "Express.js", icon: <SiExpress className="text-black dark:text-gray-200" /> },
  { name: "PostgreSQL", icon: <SiPostgresql className="text-blue-600" /> },
  { name: "AWS", icon: <SiAmazonaws className="text-orange-500" /> },
  { name: "GCP", icon: <SiGooglecloud className="text-blue-500" /> },
  { name: "Git", icon: <SiGit className="text-orange-600" /> },
  { name: "Postman", icon: <SiPostman className="text-orange-500" /> },
  { name: "Figma", icon: <SiFigma className="text-purple-500" /> },
  { name: "Jira", icon: <SiJira className="text-blue-500" /> },
  { name: "Notion", icon: <SiNotion className="text-black dark:text-white" /> },
];

export default function Skills() {
  return (
    <div className="py-8 md:py-10">
      <div className="relative bg-white dark:bg-[#111111] rounded-2xl border border-gray-200 dark:border-white/10 py-8 md:py-10 overflow-hidden">
        {/* Minimal precision grid lines */}
        <div
          className="absolute inset-0 pointer-events-none opacity-80 dark:hidden"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0, 112, 243, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 112, 243, 0.055) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none hidden dark:block"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(0, 112, 243, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 112, 243, 0.1) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Soft edge fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-white dark:from-[#111111] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-white dark:from-[#111111] to-transparent z-10" />

        <div className="relative flex flex-col gap-5">
          {/* Row 1 */}
          <div className="overflow-hidden w-full">
            <div className="flex w-max skills-marquee skills-marquee-left">
              {[...ROW_ONE, ...ROW_ONE].map((item, idx) => (
                <div
                  key={`r1-${idx}`}
                  className="mx-3 md:mx-5 flex flex-col items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-surface/80 dark:bg-white/[0.04] border border-gray-200/60 dark:border-white/10"
                  title={item.name}
                >
                  <span className="text-2xl md:text-3xl">{item.icon}</span>
                  <span className="text-[10px] text-dark-grey dark:text-gray-400 mt-1.5 font-medium">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden w-full">
            <div className="flex w-max skills-marquee skills-marquee-right">
              {[...ROW_TWO, ...ROW_TWO].map((item, idx) => (
                <div
                  key={`r2-${idx}`}
                  className="mx-3 md:mx-5 flex flex-col items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-surface/80 dark:bg-white/[0.04] border border-gray-200/60 dark:border-white/10"
                  title={item.name}
                >
                  <span className="text-2xl md:text-3xl">{item.icon}</span>
                  <span className="text-[10px] text-dark-grey dark:text-gray-400 mt-1.5 font-medium">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
