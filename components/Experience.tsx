import { useState } from "react";

interface ExperienceItem {
  year: string;
  title: string;
  organization: string;
  tag: string;
  description: string;
}

const WORK_EXPERIENCES: ExperienceItem[] = [
  {
    year: "2026",
    title: "Tech Apprentice",
    organization: "Apple Developer Academy @ UC, Jakarta",
    tag: "Professional Development",
    description:
      "Worked across 5 iOS applications, delivering 20+ product features using Apple technologies. Collaborated with a cross-functional team to define product requirements, prioritize features, and turn ideas into working products.",
  },
  {
    year: "2025",
    title: "System Analyst Intern",
    organization: "Otoritas Jasa Keuangan (OJK)",
    tag: "Internship",
    description:
      "Worked on digital licensing systems in the financial sector, analyzing business workflows, conducting UAT across 20+ scenarios, and identifying opportunities to improve system efficiency.",
  },
  {
    year: "2025",
    title: "Product Management Intern",
    organization: "Badan Riset dan Inovasi Nasional (BRIN)",
    tag: "Internship",
    description:
      "Translated stakeholder needs into product requirements, coordinated feature development with the Scrum team, and conducted 50+ test scenarios for an infectious disease monitoring platform.",
  },
  {
    year: "2024–2026",
    title: "Teaching Assistant",
    organization: "Faculty of Computer Science, Universitas Indonesia",
    tag: "Part-time",
    description:
      "Supported undergraduate learning across Software Engineering Project, Platform-Based Programming, and Calculus. Mentored and assessed 100+ students through tutorials, code reviews, and technical assignment guidance.",
  },
];

const LEADERSHIP_ACTIVITIES: ExperienceItem[] = [
  {
    year: "2026",
    title: "Saraswati Fellowship Awardee",
    organization: "Saraswati Fellowship",
    tag: "Fellowship",
    description:
      "Joined a fellowship program focused on personal growth, leadership, and professional development through mentoring and collaborative learning.",
  },
  {
    year: "2025–2026",
    title: "Software Engineer Researcher",
    organization: "Toyota Software Engineer Bootcamp",
    tag: "Research",
    description:
      "Selected among the top 8% of applicants. Explored vehicle architecture, CAN bus embedded systems, and industrial software engineering while contributing to a research project funded with IDR 20 million.",
  },
  {
    year: "2025–2026",
    title: "UX Researcher",
    organization: "SafeHome, Universitas Indonesia",
    tag: "Research",
    description:
      "Conducted user research for a gender-based violence support platform. Engaged government representatives, legal aid organizations, and marginalized communities to understand their needs and inform product development.",
  },
  {
    year: "2024–2025",
    title: "Amartha STEAM Fellowship Awardee",
    organization: "Amartha Foundation",
    tag: "Fellowship",
    description:
      "Selected as 1 of 50 fellows nationwide from over 1,000 applicants. Participated in an intensive program covering business planning, emerging technologies, sustainability, and impact-driven innovation.",
  },
  {
    year: "2023–2024",
    title: "Mentor — Foundations of Programming with Python",
    organization: "Faculty of Computer Science, Universitas Indonesia",
    tag: "Mentoring",
    description:
      "Guided first-year students in learning Python through regular mentoring sessions, assignment discussions, and debugging assistance.",
  },
  {
    year: "2022–2023",
    title: "Head of Public Relations, Publication & Documentation",
    organization: "GAPURA Goes to School 2023",
    tag: "Organization",
    description:
      "Led the public relations and publication division, managing social media, promotional materials, and event photography and videography.",
  },
  {
    year: "2020–2022",
    title: "Leader & Secretary at Akademik SIGMA",
    organization: "SMA Negeri 4 Kendari",
    tag: "Organization",
    description:
      "Led weekly mathematics study sessions, organized academic competitions, and managed organizational administration.",
  },
];

const EARLIER_JOURNEY: ExperienceItem[] = [
  {
    year: "2022–2026",
    title: "Bachelor of Computer Science (S.Kom.)",
    organization: "Universitas Indonesia",
    tag: "Education",
    description:
      "Studied Computer Science at the Faculty of Computer Science, exploring software engineering, system design, cybersecurity, and product development. Completed a thesis on a Deadline-Aware Scheduler using the Earliest Deadline First algorithm in Kubernetes.",
  },
  {
    year: "2019–2022",
    title: "High School",
    organization: "SMA Negeri 4 Kendari",
    tag: "Education",
    description:
      "Spent three years in high school in Kendari. Remote learning during the pandemic sparked my initial curiosity about technology and Computer Science.",
  },
  {
    year: "2016–2019",
    title: "Middle School",
    organization: "SMP Negeri 1 Kendari",
    tag: "Education",
    description:
      "Moved to Kendari to continue my education and began adapting to a new environment away from home.",
  },
  {
    year: "2010–2016",
    title: "Elementary School",
    organization: "SD Negeri 1 Wawotobi",
    tag: "Education",
    description:
      "Spent my early school years in Wawotobi, Southeast Sulawesi.",
  },
  {
    year: "2004",
    title: "Born in Unaaha",
    organization: "Southeast Sulawesi, Indonesia",
    tag: "Origin",
    description:
      "September 25, 2004. Born and raised in Southeast Sulawesi, where my journey began.",
  },
];

function TimelineRow({
  item,
  isLast,
}: {
  item: ExperienceItem;
  isLast: boolean;
}) {
  return (
    <div className="relative pl-10">
      {!isLast && (
        <span
          className="absolute left-[5px] top-3 -bottom-7 border-l border-apple-blue-200 dark:border-apple-blue-600/30"
          aria-hidden="true"
        />
      )}

      <span
        className="absolute left-0 top-1.5 w-3 h-3 rounded-full bg-white dark:bg-black border-2 border-apple-blue-600 dark:border-apple-blue-400"
        aria-hidden="true"
      />

      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-semibold text-base md:text-lg text-black dark:text-white leading-snug">
          {item.title}
        </h3>

        <span className="text-xs md:text-sm font-medium text-apple-blue-600 dark:text-apple-blue-400 tabular-nums">
          {item.year}
        </span>
      </div>

      <p className="text-sm text-dark-grey dark:text-gray-400 mt-0.5">
        {item.organization} · {item.tag}
      </p>

      <p className="text-sm text-black/80 dark:text-gray-300 mt-2 leading-relaxed">
        {item.description}
      </p>
    </div>
  );
}

function TimelineSection({
  title,
  items,
}: {
  title: string;
  items: ExperienceItem[];
}) {
  return (
    <section>
      <h3 className="font-semibold text-xl md:text-2xl text-black dark:text-white mb-7">
        {title}
      </h3>

      <div className="flex flex-col gap-7">
        {items.map((item, idx) => (
          <TimelineRow
            key={`${item.year}-${item.title}`}
            item={item}
            isLast={idx === items.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

function ExpandableTimelineSection({
  title,
  items,
  isOpen,
  onToggle,
  buttonLabel,
}: {
  title: string;
  items: ExperienceItem[];
  isOpen: boolean;
  onToggle: () => void;
  buttonLabel: string;
}) {
  const sectionId = `timeline-${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <section>
      <h3 className="font-semibold text-xl md:text-2xl text-black dark:text-white mb-7">
        {title}
      </h3>

      <div
        id={sectionId}
        className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-7">
            {items.map((item, idx) => (
              <TimelineRow
                key={`${item.year}-${item.title}`}
                item={item}
                isLast={idx === items.length - 1}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 pl-10">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={sectionId}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-apple-blue-600 dark:border-apple-blue-400 text-sm font-medium text-apple-blue-600 dark:text-apple-blue-400 hover:bg-apple-blue-600 hover:text-white dark:hover:bg-apple-blue-600 dark:hover:text-white transition-colors duration-200"
        >
          <span>{isOpen ? "Show less" : buttonLabel}</span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export default function Experience() {
  const [showLeadership, setShowLeadership] = useState(false);
  const [showJourney, setShowJourney] = useState(false);

  return (
    <div className="py-10 md:py-12">
      <h2 className="font-semibold text-3xl md:text-4xl text-black dark:text-white mb-10 md:mb-12">
        Experience
      </h2>

      <div className="flex flex-col gap-12 md:gap-14">
        <TimelineSection
          title="Work Experience"
          items={WORK_EXPERIENCES}
        />

        <ExpandableTimelineSection
          title="Leadership & Activities"
          items={LEADERSHIP_ACTIVITIES}
          isOpen={showLeadership}
          onToggle={() => setShowLeadership((prev) => !prev)}
          buttonLabel="Explore my activities"
        />

        <ExpandableTimelineSection
          title="Earlier Journey"
          items={EARLIER_JOURNEY}
          isOpen={showJourney}
          onToggle={() => setShowJourney((prev) => !prev)}
          buttonLabel="Explore my journey"
        />
      </div>
    </div>
  );
}