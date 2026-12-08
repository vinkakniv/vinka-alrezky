import Head from "next/head";
import { useState, useEffect } from "react";
import { AiOutlineClose } from "react-icons/ai";
import Header from "../components/Header";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import ContactForm from "../components/ContactForm";
import GameSection from "../components/GameSection";

export default function Home() {
  const [darkmode, setDarkmode] = useState(false);
  const [showGameSection, setShowGameSection] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "dark") {
        setDarkmode(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleSetDarkmode = (value: boolean) => {
    setDarkmode(value);
    try {
      localStorage.setItem("theme", value ? "dark" : "light");
    } catch {
      // Ignore storage access errors
    }
  };

  useEffect(() => {
    if (!showGameSection) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowGameSection(false);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showGameSection]);

  return (
    <div className={darkmode ? "dark" : ""}>
      <Head>
        <title>Vinka Alrezky As — Portfolio</title>
        <meta
          name="description"
          content="Portfolio of Vinka Alrezky As — Computer Science student at Universitas Indonesia."
        />
        <link rel="icon" href="/va.png" />
        <script
          type="module"
          src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"
        ></script>
      </Head>

      <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-200">
        <Header darkmode={darkmode} setDarkmode={handleSetDarkmode} />

        <main className="max-w-5xl mx-auto px-5 md:px-8 pt-14 pb-16">
          <section id="about">
            <Hero />
          </section>

          <section id="skills">
            <Skills />
          </section>

          <section id="experience">
            <Experience />
          </section>

          <section id="projects">
            <Projects />
          </section>

          {/* Pikachu 3D & Mini-Game */}
          <section id="playground" className="py-10 md:py-12">
            <h2 className="font-semibold text-3xl md:text-4xl text-black dark:text-white mb-8">
              Play with Pikachu ⚡
            </h2>

            <div className="bg-surface dark:bg-[#161617] rounded-2xl p-6 md:p-10 border border-black/[0.04] dark:border-white/[0.08] flex flex-col md:flex-row items-center gap-8">
              <div className="w-52 h-52 sm:w-60 sm:h-60 rounded-2xl bg-white dark:bg-black border border-gray-200 dark:border-white/10 overflow-hidden shrink-0">
                <model-viewer
                  src="/pikachu.glb"
                  alt="3D Pikachu Model"
                  auto-rotate
                  camera-controls
                  shadow-intensity="0.8"
                  camera-orbit="0deg 75deg 75%"
                  min-camera-orbit="auto auto 50%"
                  max-camera-orbit="auto auto 150%"
                  style={{ width: "100%", height: "100%" }}
                ></model-viewer>
              </div>

              <div className="text-center md:text-left">
                <h3 className="text-2xl font-semibold text-black dark:text-white mb-2">
                  I just love Pikachu!
                </h3>
                <p className="text-sm md:text-base text-dark-grey dark:text-gray-400 mb-6 max-w-md">
                  Enjoy this fun mini-game I added for you.
                </p>
                <button
                  type="button"
                  onClick={() => setShowGameSection(true)}
                  className="px-6 py-2.5 rounded-full text-sm font-medium bg-black text-white dark:bg-white dark:text-black border border-transparent hover:bg-white hover:text-black hover:border-black dark:hover:bg-black dark:hover:text-white dark:hover:border-white transition-colors"
                >
                  Play Mini Game
                </button>
              </div>
            </div>
          </section>

          <section id="contact">
            <ContactForm />
          </section>
        </main>

        {/* Mini-Game Modal */}
        {showGameSection && (
          <div
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowGameSection(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-modal-title"
          >
            <div
              className="bg-white dark:bg-[#161617] rounded-2xl max-w-md w-full p-6 shadow-2xl border border-black/10 dark:border-white/10 animate-scale-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2
                  id="game-modal-title"
                  className="text-lg font-semibold text-black dark:text-white"
                >
                  Pokeball Mini Game
                </h2>
                <button
                  type="button"
                  aria-label="Close mini game"
                  onClick={() => setShowGameSection(false)}
                  className="w-8 h-8 rounded-full bg-surface dark:bg-white/10 text-black dark:text-white flex items-center justify-center"
                >
                  <AiOutlineClose className="text-sm" />
                </button>
              </div>
              <GameSection />
            </div>
          </div>
        )}

        <footer className="border-t border-gray-200 dark:border-white/10 py-8 text-center text-xs text-dark-grey dark:text-gray-400">
          &copy; 2026 Vinka Alrezky As. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
