import Image from "next/image";
import { AiFillGithub, AiFillLinkedin, AiOutlineMail } from "react-icons/ai";

export default function Hero() {
  return (
    <div className="pt-20 pb-10 md:pt-28 md:pb-14 flex flex-col items-center text-center">
      {/* Clean Portrait */}
      <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border border-gray-200 dark:border-white/15 mb-6 bg-surface dark:bg-white/5">
        <Image
          src="/foto-vinka.JPG"
          alt="Vinka Alrezky As"
          fill
          priority
          className="object-cover object-center"
        />
      </div>

      {/* Greeting & Name */}
      <p className="text-base md:text-lg font-medium text-apple-blue-600 dark:text-apple-blue-400 mb-2">
        Hi, I&apos;m
      </p>
      <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-black dark:text-white mb-3">
        Vinka Alrezky As
      </h1>
      <p className="text-sm md:text-base font-medium text-dark-grey dark:text-gray-400 mb-8">
        Computer Science Student at Universitas Indonesia · Tech Enthusiast
      </p>

      {/* About Me */}
      <p className="max-w-3xl text-base md:text-lg leading-relaxed text-black/80 dark:text-gray-300 mb-8">
        With a background in Computer Science, I enjoy <strong>solving problems</strong> by understanding needs, analyzing systems, and figuring out how technology can provide practical solutions. I'm particularly interested in <strong>solution architecture</strong>, <strong>product management</strong>, and <strong>system analysis</strong>, especially in projects where technology can create <strong>meaningful impact</strong>.
      </p>

      {/* Social Links */}
      <div className="flex items-center justify-center gap-6">
        <a
          href="https://github.com/vinkakniv"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-black dark:text-white hover:text-apple-blue-600 dark:hover:text-apple-blue-400 hover:scale-110 transition-all duration-200"
        >
          <AiFillGithub className="text-2xl" />
        </a>
        <a
          href="https://www.linkedin.com/in/vinka-alrezky-a-6b6a19245/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-black dark:text-white hover:text-apple-blue-600 dark:hover:text-apple-blue-400 hover:scale-110 transition-all duration-200"
        >
          <AiFillLinkedin className="text-2xl" />
        </a>
        <a
          href="mailto:vinka.aeris@gmail.com"
          aria-label="Email"
          className="text-black dark:text-white hover:text-apple-blue-600 dark:hover:text-apple-blue-400 hover:scale-110 transition-all duration-200"
        >
          <AiOutlineMail className="text-2xl" />
        </a>
      </div>
    </div>
  );
}
