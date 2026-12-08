import { useState } from "react";
import { BsFillMoonStarsFill, BsFillSunFill } from "react-icons/bs";

interface HeaderProps {
  darkmode: boolean;
  setDarkmode: (darkmode: boolean) => void;
}

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Header({ darkmode, setDarkmode }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200/70 dark:border-white/10">
      <nav className="max-w-5xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-base font-semibold tracking-tight text-black dark:text-white hover:text-apple-blue-600 dark:hover:text-apple-blue-400 transition-colors"
        >
          VA<span className="text-apple-blue-600 dark:text-apple-blue-400">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="text-sm text-dark-grey dark:text-gray-400 hover:text-apple-blue-600 dark:hover:text-apple-blue-400 transition-colors"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDarkmode(!darkmode)}
            aria-label={darkmode ? "Switch to light mode" : "Switch to dark mode"}
            className="w-8 h-8 rounded-full flex items-center justify-center text-dark-grey dark:text-gray-300 hover:bg-apple-blue-50 dark:hover:bg-white/10 hover:text-apple-blue-600 dark:hover:text-apple-blue-400 transition-colors"
          >
            {darkmode ? (
              <BsFillSunFill className="text-sm" />
            ) : (
              <BsFillMoonStarsFill className="text-xs" />
            )}
          </button>

          <a
            href="/Vinka Alrezky As CV.pdf"
            download
            className="px-4 py-1.5 rounded-full text-xs font-medium bg-apple-blue-600 hover:bg-apple-blue-700 text-white transition-colors"
          >
            Resume
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            className="md:hidden w-8 h-8 rounded-full flex items-center justify-center text-black dark:text-white hover:bg-surface dark:hover:bg-white/10 transition-colors"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-200/70 dark:border-white/10 bg-white/95 dark:bg-black/95 px-5 py-4">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-2 text-sm font-medium text-dark-grey dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
