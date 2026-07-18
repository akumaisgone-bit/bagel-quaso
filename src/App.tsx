import React, { useState, useEffect, useRef, useMemo } from 'react';

// --- Assets Config ---
const puzzleImg = "/puzzle.png";
const flowerUrls = [
  "/flower1.png",
  "/flower2.png",
  "/flower3.png",
  "/flower4.png",
  "/flower5.png",
  "/flower6.png",
  "/flower7.png",
  "/flower8.png",
  "/flower9.png",
  "/flower10.png"
];

const loveLetterText = `HAIAIAIAI Baby I am so glad everything fixed and we finally can rest a bit after everything happened with us. I made this specifically to cheer you up after I have given so much pain indirectly to you. Yk my love like my sweet rosogolla then alu porotha then kokonath amar baby susu. Ami toke ki shob nam diy lol. But yk I wanna marry you genuinely like I love you very much and I gen cannot live without you. We don’t meet much these days and we suffered a lot and we miss eachother a lot too but this is making our relationship strong and also we went through a lot BUT we never let eachother go or we couldn’t let it happen to break up. So much has happened and I am glad that we are here today and I WANT TO MARRY YOU ANUSHKA. THATS ALL I KNOW. I want to die knowing that I have loved my dear beloved anushka and I have held her hand my whole life and yk I just want you. That’s all

Your beloved,
Anshwu`;

const spotifyTracks = [
  "5iqplWuoAAsYPh9yTR4Q7M",
  "5G35TRr9gHhV0GxCvIVC1t",
  "4RhUzNTIizb1aPOQfjhpmB",
  "0luw44Of3IgnW2CHRnW2f7"
];

// --- Background Video Component ---
function BackgroundVideo() {
  return (
    <div className="fixed inset-0 w-full h-full object-cover z-0 overflow-hidden pointer-events-none">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-60"
        src="/background.mp4"
      />
      <div className="absolute inset-0 bg-black/75 mix-blend-multiply" />
    </div>
  );
}

// --- 1. Scroll Reveal Wrapper ---
interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
}

function ScrollReveal({ children, className = "" }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out will-change-transform ${className} ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[30px]"
      }`}
    >
      {children}
    </div>
  );
}

// --- 2. Sliding Puzzle Game ---
interface PuzzleProps {
  onSolved: () => void;
}

function SlidingPuzzle({ onSolved }: PuzzleProps) {
  const [tiles, setTiles] = useState<number[]>(() => {
    const arr = Array.from({ length: 16 }, (_, i) => i);
    // Shuffle tiles
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    // Prevent starting in an already solved state
    const isAlreadySolved = arr.every((val, idx) => val === idx);
    if (isAlreadySolved) {
      [arr[0], arr[1]] = [arr[1], arr[0]];
    }
    return arr;
  });

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const isSolved = useMemo(() => tiles.every((val, idx) => val === idx), [tiles]);
  const triggeredSolvedRef = useRef(false);

  useEffect(() => {
    if (isSolved && !triggeredSolvedRef.current) {
      triggeredSolvedRef.current = true;
      onSolved();
    }
  }, [isSolved, onSolved]);

  const handleTileClick = (idx: number) => {
    if (isSolved) return;

    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else {
      if (selectedIdx === idx) {
        setSelectedIdx(null);
      } else {
        const newTiles = [...tiles];
        // Swap selected and clicked tiles
        [newTiles[selectedIdx], newTiles[idx]] = [newTiles[idx], newTiles[selectedIdx]];
        setTiles(newTiles);
        setSelectedIdx(null);
      }
    }
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-2xl md:text-3xl font-serif text-pink-200/90 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
        solve our little picture ♡
      </h2>
      <p className="text-sm text-pink-300/80 text-center max-w-md">
        tap two tiles to swap them. the page unlocks when the picture is complete.
      </p>

      <div
        className="relative rounded-2xl p-2 bg-black/40 border border-white/10 backdrop-blur shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
        style={{ width: "min(90vw, 480px)" }}
      >
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: "repeat(4, 1fr)", aspectRatio: "1 / 1" }}
        >
          {tiles.map((tileVal, idx) => {
            const originalRow = Math.floor(tileVal / 4);
            const originalCol = tileVal % 4;
            const isSelected = selectedIdx === idx;
            const isCorrectPosition = tileVal === idx;

            return (
              <button
                key={idx}
                onClick={() => handleTileClick(idx)}
                className="relative rounded-md overflow-hidden transition-transform active:scale-95 cursor-pointer"
                style={{
                  backgroundImage: `url(${puzzleImg})`,
                  backgroundSize: "400% 400%",
                  backgroundPosition: `${(originalCol / 3) * 100}% ${(originalRow / 3) * 100}%`,
                  outline: isSelected
                    ? "3px solid #ff5c8a"
                    : isSolved
                    ? "1px solid transparent"
                    : isCorrectPosition
                    ? "2px solid rgba(255,92,138,0.35)"
                    : "1px solid rgba(255,255,255,0.6)",
                  outlineOffset: isSelected ? "-3px" : "-1px"
                }}
                aria-label={`tile ${idx + 1}`}
              />
            );
          })}
        </div>
      </div>

      {isSolved && (
        <div className="text-pink-400 font-serif text-lg animate-pulse mt-4 drop-shadow-[0_0_8px_rgba(255,92,138,0.6)]">
          ♡ scroll down, my love ♡
        </div>
      )}
    </div>
  );
}

// --- 3. Love Letter Card ---
function LoveLetter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = useMemo(() => loveLetterText.split(/\s+/), []);
  const [wordCount, setWordCount] = useState(0);
  const startedAnimation = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !startedAnimation.current) {
            startedAnimation.current = true;
            observer.disconnect();

            let currentCount = 0;
            const typeWord = () => {
              currentCount += 1;
              setWordCount(currentCount);
              if (currentCount < words.length) {
                window.setTimeout(typeWord, 90);
              }
            };
            window.setTimeout(typeWord, 200);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [words.length]);

  return (
    <section ref={containerRef} className="min-h-screen w-full flex items-center justify-center py-24 px-6">
      <div
        className="relative max-w-2xl w-full p-10 md:p-14 rounded-2xl border border-pink-500/10"
        style={{
          background: "rgba(0, 0, 0, 0.55)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 30px 60px -20px rgba(0, 0, 0, 0.7), 0 0 50px rgba(255, 92, 138, 0.05)",
        }}
      >
        <p className="font-serif text-pink-100/90 leading-relaxed text-lg md:text-xl tracking-wide" style={{ whiteSpace: "pre-wrap" }}>
          {words.map((word, idx) => (
            <span
              key={idx}
              style={{
                opacity: idx < wordCount ? 1 : 0,
                transition: "opacity 500ms ease-out"
              }}
            >
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

// --- 4. Spotify Playlist ---
function Playlist() {
  return (
    <section className="min-h-screen w-full py-24 px-6 flex flex-col items-center gap-8">
      <h2 className="text-3xl font-serif text-pink-200/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
        our little playlist ♡
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {spotifyTracks.map((trackId) => (
          <iframe
            key={trackId}
            title={`spotify-${trackId}`}
            src={`https://open.spotify.com/embed/track/${trackId}?utm_source=generator`}
            width="100%"
            height="152"
            frameBorder={0}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ borderRadius: 12 }}
          />
        ))}
      </div>
    </section>
  );
}

// --- 5. Relationship Ticker & Counter ---
interface CounterProps {
  onBack: () => void;
}

function RelationshipCounter({ onBack }: CounterProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const startDate = useMemo(() => new Date("2026-02-17T23:21:00").getTime(), []);
  const difference = Math.max(0, now - startDate);

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  const Box = ({ n, label }: { n: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="text-4xl md:text-6xl font-mono font-bold text-pink-400 tabular-nums px-4 py-2 rounded-xl bg-black/40 border border-white/10 backdrop-blur min-w-[80px] md:min-w-[120px] text-center shadow-[0_8px_20px_rgba(0,0,0,0.5)] drop-shadow-[0_0_8px_rgba(255,92,138,0.4)]">
        {String(n).padStart(2, "0")}
      </div>
      <div className="text-xs md:text-sm text-pink-200/70 mt-2 uppercase tracking-widest">
        {label}
      </div>
    </div>
  );

  return (
    <section className="min-h-screen w-full py-24 px-6 flex flex-col items-center justify-center gap-10">
      <h2 className="text-3xl font-serif text-pink-200/90 text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
        every second with you ♡
      </h2>
      <div className="flex flex-wrap gap-4 justify-center">
        <Box n={days} label="days" />
        <Box n={hours} label="hours" />
        <Box n={minutes} label="minutes" />
        <Box n={seconds} label="seconds" />
      </div>
      <p className="font-serif italic text-lg md:text-xl text-pink-100/80 text-center max-w-xl px-4">
        This is how long I’ve loved you, and I’ve never regretted a single second of it.
      </p>
      <button
        onClick={onBack}
        className="mt-8 px-8 py-3 rounded-full bg-[#ff5c8a] text-white font-medium text-lg shadow-[0_10px_30px_rgba(255,92,138,0.3)] hover:shadow-[0_10px_35px_rgba(255,92,138,0.5)] active:scale-95 transition cursor-pointer"
      >
        ← back
      </button>
    </section>
  );
}

// --- 6. Falling Petals Background Animation ---
function FallingPetals() {
  const petals = useMemo(() => {
    return Array.from({ length: 22 }, (_, idx) => {
      const size = 24 + Math.random() * 40;
      return {
        id: idx,
        url: flowerUrls[idx % flowerUrls.length],
        left: Math.random() * 100,
        size,
        delay: -Math.random() * 18,
        duration: 12 + Math.random() * 14,
        drift: (Math.random() - 0.5) * 60,
        spin: (Math.random() - 0.5) * 720
      };
    });
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0, opacity: 0.5 }} aria-hidden="true">
      {petals.map((petal) => (
        <img
          key={petal.id}
          src={petal.url}
          alt=""
          style={{
            position: "absolute",
            top: "-10%",
            left: `${petal.left}%`,
            width: petal.size,
            height: petal.size,
            objectFit: "contain",
            animation: `page2-petal-fall ${petal.duration}s linear ${petal.delay}s infinite`,
            // Set custom variables for keyframes
            // @ts-ignore
            "--drift": `${petal.drift}px`,
            "--spin": `${petal.spin}deg`
          }}
        />
      ))}
      <style>{`
        @keyframes page2-petal-fall {
          0% {
            transform: translate3d(0, 0, 0) rotate(0deg);
          }
          100% {
            transform: translate3d(var(--drift), 120vh, 0) rotate(var(--spin));
          }
        }
      `}</style>
    </div>
  );
}

// --- 6.5. This Is Us Component ---
function ThisIsUs() {
  return (
    <section className="w-full py-16 px-6 flex flex-col items-center gap-6">
      <div className="relative rounded-2xl overflow-hidden p-2 bg-black/40 border border-white/10 backdrop-blur shadow-[0_20px_60px_rgba(0,0,0,0.5)] max-w-sm md:max-w-md">
        <img
          src="/us.jpg"
          alt="this is us btw :3"
          className="rounded-xl w-full h-auto object-contain max-h-[320px]"
        />
      </div>
      <p className="font-serif italic text-xl text-pink-200/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]">
        this is us btw :3
      </p>
    </section>
  );
}

// --- 7. Unlocked Dashboard Container ---
interface UnlockedScreenProps {
  onBack: () => void;
}

function UnlockedDashboard({ onBack }: UnlockedScreenProps) {
  const [isLocked, setIsLocked] = useState(false);
  const [puzzleSolved, setPuzzleSolved] = useState(false);

  useEffect(() => {
    if (!puzzleSolved) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [puzzleSolved]);

  const handleBack = () => {
    if (isLocked) return;
    setIsLocked(true);
    // Wait for fadeout animation to complete, then return to lock screen
    setTimeout(() => {
      document.body.style.overflow = "";
      window.scrollTo(0, 0);
      onBack();
    }, 700);
  };

  return (
    <div
      className="w-full min-h-screen relative bg-transparent"
      style={{
        opacity: isLocked ? 0 : 1,
        transition: "opacity 700ms ease-out"
      }}
    >
      <FallingPetals />
      <div className="relative" style={{ zIndex: 1 }}>
        <ScrollReveal>
          <section className="min-h-screen w-full flex items-center justify-center py-16 px-6">
            <SlidingPuzzle onSolved={() => setPuzzleSolved(true)} />
          </section>
        </ScrollReveal>

        {puzzleSolved && (
          <>
            <ScrollReveal>
              <LoveLetter />
            </ScrollReveal>

            <ScrollReveal>
              <Playlist />
            </ScrollReveal>

            <ScrollReveal>
              <ThisIsUs />
            </ScrollReveal>

            <ScrollReveal>
              <RelationshipCounter onBack={handleBack} />
            </ScrollReveal>
          </>
        )}
      </div>
    </div>
  );
}

// --- 8. Pixel Heart Graphic ---
interface HeartProps {
  shake: boolean;
}

const heartGrid = [
  [0, 1, 1, 0, 0, 0, 1, 1, 0],
  [1, 1, 1, 1, 0, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 1, 1, 0, 0, 0],
  [0, 0, 0, 0, 1, 0, 0, 0, 0]
];

function PixelHeart({ shake }: HeartProps) {
  return (
    <div
      className={`pixel-heart ${shake ? "shake" : ""}`}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${heartGrid[0].length}, 10px)`,
        gridTemplateRows: `repeat(${heartGrid.length}, 10px)`,
        gap: 0
      }}
    >
      {heartGrid.flat().map((filled, idx) => (
        <div
          key={idx}
          style={{
            width: 10,
            height: 10,
            background: filled ? "#ff5c8a" : "transparent",
            boxShadow: filled ? "inset 0 0 0 1px #e6c5b9" : undefined
          }}
        />
      ))}
    </div>
  );
}

// --- 9. Numeric Keypad ---
interface KeypadProps {
  onDigit: (digit: string) => void;
  onClear: () => void;
}

function NumericKeypad({ onDigit, onClear }: KeypadProps) {
  const buttons = [
    "1", "2", "3",
    "4", "5", "6",
    "7", "8", "9",
    "", "0", "⌫"
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {buttons.map((btn, idx) => {
        if (btn === "") return <div key={idx} />;

        return (
          <button
            key={idx}
            onClick={() => (btn === "⌫" ? onClear() : onDigit(btn))}
            className="w-16 h-16 rounded-full bg-white/10 border border-white/20 backdrop-blur text-2xl font-light text-white shadow-[0_4px_14px_rgba(0,0,0,0.3)] hover:bg-white/20 active:scale-95 transition cursor-pointer flex items-center justify-center select-none"
          >
            {btn}
          </button>
        );
      })}
    </div>
  );
}

// --- 10. Burst Transition Animation ---
interface BurstTransitionProps {
  onDrained: () => void;
  onSwap: () => void;
}

function BurstTransition({ onDrained, onSwap }: BurstTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const onDrainedRef = useRef(onDrained);
  const onSwapRef = useRef(onSwap);

  onDrainedRef.current = onDrained;
  onSwapRef.current = onSwap;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const maxCellSize = Math.max(120, Math.min(220, width / 7));
    const activePetals: Array<{
      el: HTMLImageElement;
      x: number;
      y: number;
      vy: number;
      rot: number;
      vr: number;
    }> = [];

    let isSpawning = true;
    let hasSwapped = false;
    let startTime = 0;
    let lastTime = 0;
    let animationFrameId = 0;

    const spawnPetal = (spawnY: number) => {
      const img = document.createElement("img");
      img.src = flowerUrls[Math.floor(Math.random() * flowerUrls.length)];
      img.decoding = "async";
      img.draggable = false;

      const size = maxCellSize * (0.75 + Math.random() * 0.7);
      img.style.cssText = `position:absolute;left:0;top:0;width:${size}px;height:${size}px;object-fit:contain;will-change:transform;pointer-events:none;user-select:none;`;
      container.appendChild(img);

      const spawnX = Math.random() * (width + size) - size / 2;
      activePetals.push({
        el: img,
        x: spawnX,
        y: spawnY - size / 2,
        vy: 750 + Math.random() * 950,
        rot: (Math.random() - 0.5) * 80,
        vr: (Math.random() - 0.5) * 70
      });
    };

    const maxSpawnsPerRow = Math.ceil(width / (maxCellSize * 0.55));

    const tick = (timestamp: number) => {
      if (!startTime) {
        startTime = timestamp;
        lastTime = timestamp;
      }
      const dt = Math.min(0.05, (timestamp - lastTime) / 1000);
      lastTime = timestamp;

      const elapsed = timestamp - startTime;

      if (elapsed >= 4000 && isSpawning) {
        isSpawning = false;
      }
      if (elapsed >= 3500 && !hasSwapped) {
        hasSwapped = true;
        onSwapRef.current();
      }

      if (isSpawning) {
        let spawnCount;
        if (elapsed < 90) {
          spawnCount = Math.random() < 0.6 ? 1 : 2;
        } else {
          const spawnProgress = Math.min(1, (elapsed - 90) / 460);
          const t = (Math.exp(4 * spawnProgress) - 1) / (Math.exp(4) - 1);
          spawnCount = Math.max(2, Math.ceil(2 + t * (maxSpawnsPerRow - 2)));
        }
        for (let i = 0; i < spawnCount; i++) {
          spawnPetal(-maxCellSize - Math.random() * maxCellSize * 2);
        }
      }

      for (let i = activePetals.length - 1; i >= 0; i--) {
        const p = activePetals[i];
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) rotate(${p.rot}deg)`;

        if (p.y > height + 240) {
          p.el.remove();
          activePetals.splice(i, 1);
        }
      }

      if (!isSpawning && activePetals.length === 0) {
        onDrainedRef.current();
        return;
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      activePetals.forEach((p) => p.el.remove());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 overflow-hidden pointer-events-none"
      aria-hidden="true"
    />
  );
}

// --- 11. Main App ---
export default function App() {
  const [passcode, setPasscode] = useState("");
  const [isShaking, setIsShaking] = useState(false);
  const [screenState, setScreenState] = useState<"lock" | "fall" | "inside">("lock");
  const [showDashboard, setShowDashboard] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const frameId = requestAnimationFrame(() => setIsReady(true));
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleDigit = (digit: string) => {
    if (passcode.length >= 6 || screenState !== "lock") return;

    const newCode = passcode + digit;
    setPasscode(newCode);

    if (newCode.length === 6) {
      if (newCode === "170226") {
        setTimeout(() => setScreenState("fall"), 150);
      } else {
        setIsShaking(true);
        setTimeout(() => {
          setIsShaking(false);
          setPasscode("");
        }, 500);
      }
    }
  };

  const handleClear = () => {
    setPasscode(passcode.slice(0, -1));
  };

  const handleReset = () => {
    setPasscode("");
    setShowDashboard(false);
    setIsReady(false);
    setScreenState("lock");
    requestAnimationFrame(() => setIsReady(true));
  };

  return (
    <>
      <BackgroundVideo />

      {screenState !== "lock" && (
        <div
          style={{
            position: screenState === "inside" ? "static" : "fixed",
            inset: 0,
            zIndex: 0,
            overflow: screenState === "inside" ? "visible" : "hidden"
          }}
        >
          <UnlockedDashboard onBack={handleReset} />
        </div>
      )}

      {(screenState === "lock" || (screenState === "fall" && !showDashboard)) && (
        <div
          className="min-h-screen w-full flex items-center justify-center transition-opacity duration-1000 ease-out fixed inset-0 z-30"
          style={{
            backgroundColor: "transparent",
            opacity: isReady ? 1 : 0
          }}
        >
          <div className="flex flex-col items-center gap-8">
            <PixelHeart shake={isShaking} />

            <div className="flex gap-3">
              {[0, 1, 2, 3, 4, 5].map((idx) => (
                <div
                  key={idx}
                  className="w-3 h-3 rounded-full transition-colors duration-200"
                  style={{
                    background: idx < passcode.length ? "#ff5c8a" : "rgba(255, 255, 255, 0.25)"
                  }}
                />
              ))}
            </div>

            <NumericKeypad onDigit={handleDigit} onClear={handleClear} />
          </div>
        </div>
      )}

      {screenState === "fall" && (
        <BurstTransition
          onDrained={() => setScreenState("inside")}
          onSwap={() => setShowDashboard(true)}
        />
      )}
    </>
  );
}
