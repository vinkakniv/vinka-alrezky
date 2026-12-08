import { useState, useEffect, useRef, useCallback, CSSProperties } from "react";
import Image from "next/image";
import { AiOutlineClose } from "react-icons/ai";
import { HiOutlineVolumeUp, HiOutlineVolumeOff } from "react-icons/hi";

const BOARD_SIZE = 272;
const TARGET_SIZE = 56;

const POP_PARTICLES = [
  { tx: "-125px", ty: "-82px", rot: "-22deg", delay: "0.02s", symbol: "⚡", color: "text-amber-400 text-lg" },
  { tx: "125px", ty: "-78px", rot: "24deg", delay: "0.04s", symbol: "⚡", color: "text-amber-400 text-lg" },
  { tx: "-148px", ty: "-12px", rot: "-35deg", delay: "0.05s", symbol: "★", color: "text-orange-400 text-base" },
  { tx: "150px", ty: "-8px", rot: "32deg", delay: "0.05s", symbol: "✦", color: "text-yellow-400 text-lg" },
  { tx: "0px", ty: "-118px", rot: "10deg", delay: "0.03s", symbol: "✨", color: "text-yellow-400 text-xl" },
  { tx: "-78px", ty: "-112px", rot: "-18deg", delay: "0.06s", symbol: "✦", color: "text-pink-400 text-sm" },
  { tx: "82px", ty: "-110px", rot: "20deg", delay: "0.07s", symbol: "★", color: "text-sky-400 text-sm" },
  { tx: "-132px", ty: "54px", rot: "-28deg", delay: "0.08s", symbol: "✨", color: "text-amber-300 text-base" },
  { tx: "134px", ty: "52px", rot: "28deg", delay: "0.09s", symbol: "⚡", color: "text-yellow-400 text-base" },
  { tx: "-96px", ty: "-92px", rot: "-15deg", delay: "0.06s", dot: "bg-yellow-400 w-3 h-3" },
  { tx: "98px", ty: "-90px", rot: "18deg", delay: "0.07s", dot: "bg-pink-400 w-2.5 h-2.5" },
  { tx: "-156px", ty: "22px", rot: "-25deg", delay: "0.09s", dot: "bg-sky-400 w-2.5 h-2.5" },
  { tx: "158px", ty: "24px", rot: "25deg", delay: "0.1s", dot: "bg-amber-400 w-3 h-3" },
  { tx: "-48px", ty: "-118px", rot: "-40deg", delay: "0.11s", dot: "bg-emerald-400 w-2 h-2" },
  { tx: "52px", ty: "-116px", rot: "40deg", delay: "0.12s", dot: "bg-rose-400 w-2 h-2" },
  { tx: "-106px", ty: "82px", rot: "-12deg", delay: "0.1s", dot: "bg-yellow-300 w-2.5 h-2.5" },
  { tx: "108px", ty: "80px", rot: "14deg", delay: "0.11s", dot: "bg-orange-400 w-2.5 h-2.5" },
];

function randomPosition() {
  const max = BOARD_SIZE - TARGET_SIZE;
  return {
    x: Math.floor(Math.random() * max),
    y: Math.floor(Math.random() * max),
  };
}

export default function GameSection() {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isGameActive, setIsGameActive] = useState(false);
  const [pokeballPosition, setPokeballPosition] = useState({ x: 100, y: 100 });
  const [pokeballVisible, setPokeballVisible] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const respawnTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const soundEnabledRef = useRef(soundEnabled);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const getAudioContext = useCallback(() => {
    if (typeof window === "undefined") return null;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      if (audioCtxRef.current.state === "suspended") {
        audioCtxRef.current.resume().catch(() => {});
      }
      return audioCtxRef.current;
    } catch {
      return null;
    }
  }, []);

  const playCatchSound = useCallback(() => {
    if (!soundEnabledRef.current) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(1040, now + 0.08);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch {
      // Ignore audio errors
    }
  }, [getAudioContext]);

  // Cute "Pi-ka-pyung! ⚡" synthesized Pikachu-inspired chirp
  const playPikachuPyungSound = useCallback(() => {
    if (!soundEnabledRef.current) return;
    const ctx = getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;

      const chirp = (
        startOffset: number,
        duration: number,
        startFreq: number,
        peakFreq: number,
        endFreq: number,
        type: OscillatorType = "triangle",
        volume = 0.18
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const t0 = now + startOffset;

        osc.type = type;
        osc.frequency.setValueAtTime(startFreq, t0);
        osc.frequency.exponentialRampToValueAtTime(peakFreq, t0 + duration * 0.55);
        osc.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);

        gain.gain.setValueAtTime(0.001, t0);
        gain.gain.linearRampToValueAtTime(volume, t0 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + duration + 0.02);
      };

      // "Pi-"
      chirp(0.0, 0.11, 880, 1140, 1020, "triangle", 0.16);
      // "-ka-"
      chirp(0.13, 0.11, 988, 1280, 1175, "triangle", 0.17);
      // "-pyuuuung!"
      chirp(0.27, 0.34, 932, 1760, 1480, "sine", 0.22);
      // Electric sparkle overtone
      chirp(0.30, 0.28, 1865, 2637, 2217, "sine", 0.08);
    } catch {
      // Ignore audio errors
    }
  }, [getAudioContext]);

  useEffect(() => {
    if (!isGameActive) return;

    const timerInterval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsGameActive(false);
          setPokeballVisible(false);
          setShowResult(true);
          playPikachuPyungSound();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const moveInterval = setInterval(() => {
      setPokeballPosition(randomPosition());
      setPokeballVisible(true);
    }, 1100);

    return () => {
      clearInterval(timerInterval);
      clearInterval(moveInterval);
    };
  }, [isGameActive, playPikachuPyungSound]);

  useEffect(() => {
    return () => {
      if (respawnTimerRef.current) clearTimeout(respawnTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const startGame = () => {
    getAudioContext();
    if (respawnTimerRef.current) clearTimeout(respawnTimerRef.current);
    setScore(0);
    setTimeLeft(30);
    setShowResult(false);
    setPokeballPosition(randomPosition());
    setPokeballVisible(true);
    setIsGameActive(true);
  };

  const stopGame = () => {
    if (respawnTimerRef.current) clearTimeout(respawnTimerRef.current);
    setIsGameActive(false);
    setPokeballVisible(false);
    setTimeLeft(30);
  };

  const catchPokeball = () => {
    if (!isGameActive) return;

    playCatchSound();
    setScore((prev) => prev + 1);
    setPokeballVisible(false);

    if (respawnTimerRef.current) clearTimeout(respawnTimerRef.current);
    respawnTimerRef.current = setTimeout(() => {
      setPokeballPosition(randomPosition());
      setPokeballVisible(true);
    }, 180);
  };

  return (
    <div className="w-full">
      <p className="text-sm text-dark-grey dark:text-gray-400 text-center mb-4">
        Catch as many Pokeballs as you can in 30 seconds.
      </p>

      <div className="flex items-center justify-center gap-2.5 mb-5 flex-wrap">
        <span className="px-4 py-1.5 rounded-full bg-surface dark:bg-white/10 text-sm font-medium text-black dark:text-white tabular-nums">
          Score: {score}
        </span>
        <span className="px-4 py-1.5 rounded-full bg-surface dark:bg-white/10 text-sm font-medium text-black dark:text-white tabular-nums">
          Time: {timeLeft}s
        </span>
        <button
          type="button"
          onClick={() => {
            getAudioContext();
            setSoundEnabled((prev) => !prev);
          }}
          aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
          className="px-3 py-1.5 rounded-full bg-surface dark:bg-white/10 text-sm text-black dark:text-white inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity"
        >
          {soundEnabled ? (
            <>
              <HiOutlineVolumeUp className="text-base" />
              <span className="text-xs font-medium">SFX On</span>
            </>
          ) : (
            <>
              <HiOutlineVolumeOff className="text-base text-dark-grey dark:text-gray-400" />
              <span className="text-xs font-medium text-dark-grey dark:text-gray-400">Muted</span>
            </>
          )}
        </button>
      </div>

      <div
        className="relative mx-auto rounded-2xl bg-surface dark:bg-black border border-gray-200 dark:border-white/10 overflow-hidden"
        style={{ width: `${BOARD_SIZE}px`, height: `${BOARD_SIZE}px` }}
      >
        {!isGameActive && (
          <div className="absolute inset-0 flex items-center justify-center text-sm text-dark-grey dark:text-gray-400">
            Press Start to play
          </div>
        )}

        {pokeballVisible && isGameActive && (
          <button
            type="button"
            aria-label="Catch Pokeball"
            onClick={catchPokeball}
            className="absolute w-14 h-14 flex items-center justify-center cursor-pointer transition-transform duration-150 hover:scale-110 active:scale-90 focus:outline-none"
            style={{
              left: `${pokeballPosition.x}px`,
              top: `${pokeballPosition.y}px`,
            }}
          >
            <Image
              src="/Poke_Ball.png"
              alt="Pokeball"
              width={52}
              height={52}
              className="drop-shadow-md pointer-events-none"
            />
          </button>
        )}
      </div>

      <div className="flex justify-center mt-5">
        {!isGameActive ? (
          <button
            type="button"
            onClick={startGame}
            className="px-6 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black border border-transparent hover:bg-white hover:text-black hover:border-black dark:hover:bg-black dark:hover:text-white dark:hover:border-white text-sm font-medium transition-colors"
          >
            Start Game
          </button>
        ) : (
          <button
            type="button"
            onClick={stopGame}
            className="px-6 py-2.5 rounded-full border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black text-sm font-medium transition-colors"
          >
            Reset
          </button>
        )}
      </div>

      {/* Full Pop-Out Pikachu Celebration Overlay (unconstrained outside the game board!) */}
      {showResult && (
        <div
          className="fixed inset-0 z-[60] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setShowResult(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Game result"
        >
          <div
            className="relative w-full max-w-sm bg-white dark:bg-[#161617] rounded-3xl pt-20 pb-7 px-6 text-center shadow-2xl border border-black/10 dark:border-white/10 overflow-visible animate-scale-in mt-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close result"
              onClick={() => setShowResult(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-surface dark:bg-white/10 text-black dark:text-white flex items-center justify-center hover:opacity-75 transition-opacity"
            >
              <AiOutlineClose className="text-sm" />
            </button>

            {/* Popping Pikachu + Unconstrained Particle Burst */}
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-36 h-36 flex items-center justify-center overflow-visible">
              {/* Expanding shockwave rings */}
              <span
                className="absolute inset-3 rounded-full border-2 border-yellow-400/80 animate-ring-pop pointer-events-none"
                aria-hidden="true"
              />
              <span
                className="absolute inset-5 rounded-full border-2 border-amber-300/70 animate-ring-pop pointer-events-none"
                style={{ animationDelay: "0.14s" }}
                aria-hidden="true"
              />

              {/* Warm electric glow */}
              <div
                className="absolute inset-3 rounded-full bg-yellow-300/60 dark:bg-yellow-400/35 blur-xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Printilan-printilan burst freely outside container */}
              {POP_PARTICLES.map((p, idx) => (
                <span
                  key={idx}
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 pointer-events-none animate-particle-pop"
                  style={
                    {
                      "--tx": p.tx,
                      "--ty": p.ty,
                      "--rot": p.rot,
                      "--delay": p.delay,
                    } as CSSProperties
                  }
                >
                  {p.symbol ? (
                    <span
                      className={`block leading-none animate-twinkle ${p.color}`}
                      style={{ animationDelay: `${idx * 0.14}s` }}
                    >
                      {p.symbol}
                    </span>
                  ) : (
                    <span
                      className={`block rounded-full animate-twinkle ${p.dot}`}
                      style={{ animationDelay: `${idx * 0.14}s` }}
                    />
                  )}
                </span>
              ))}

              {/* Big 3D Pikachu popping out */}
              <div
                onClick={playPikachuPyungSound}
                title="Tap Pikachu for sound!"
                className="relative z-10 w-36 h-36 animate-pikachu-pyung cursor-pointer"
              >
                <model-viewer
                  src="/pikachu.glb"
                  alt="Pikachu celebrating"
                  auto-rotate
                  camera-orbit="0deg 75deg 82%"
                  style={{ width: "100%", height: "100%" }}
                ></model-viewer>
              </div>
            </div>

            <p className="text-sm font-semibold text-amber-500 mb-1 animate-pikachu-pyung">
              Pika-pyung! ⚡
            </p>
            <h3 className="text-3xl font-semibold text-black dark:text-white mb-1.5">
              {score} Caught
            </h3>
            <p className="text-sm text-dark-grey dark:text-gray-400 mb-6">
              {score >= 15
                ? "Very fast!"
                : score >= 8
                ? "Nice job!"
                : "Try another round!"}
            </p>

            <div className="flex items-center justify-center gap-2.5">
              <button
                type="button"
                onClick={playPikachuPyungSound}
                className="px-4 py-2.5 rounded-full bg-surface dark:bg-white/10 text-black dark:text-white text-sm font-medium inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity"
              >
                <HiOutlineVolumeUp className="text-base" />
                <span>Pika!</span>
              </button>
              <button
                type="button"
                onClick={startGame}
                className="px-6 py-2.5 rounded-full bg-black text-white dark:bg-white dark:text-black text-sm font-medium hover:opacity-85 transition-opacity"
              >
                Play Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
