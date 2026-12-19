import { motion } from "framer-motion";
import { Download, Smile, Sparkles, Star } from "lucide-react";
import { Reveal } from "./Reveal";
import competitions from "@/assets/5827835863067464157.jpg";
import events from "@/assets/5827835863067464233.jpg";
import journal from "@/assets/5827835863067464280.jpg";
import coding from "@/assets/fun-coding.jpg";

type BoardShot = {
  src: string;
  alt: string;
  label: string;
  caption: string;
  tilt: number;
  tape: "tl" | "tr" | "top";
  pinSide: "left" | "right" | "center";
};

const shots: [BoardShot, BoardShot, BoardShot, BoardShot] = [
  {
    src: events,
    alt: "Attending tech & design events",
    label: "Events Power",
    caption: "love attending events",
    tilt: -3,
    tape: "tl",
    pinSide: "right",
  },
  {
    src: competitions,
    alt: "NASA Space Apps Cairo badge",
    label: "NASA Space Apps",
    caption: "enjoy competitions & their atmosphere",
    tilt: 2.5,
    tape: "tr",
    pinSide: "left",
  },
  {
    src: coding,
    alt: "Code on a screen late at night",
    label: "After 2h Coding",
    caption: "one tiny error ruins everything",
    tilt: -2,
    tape: "top",
    pinSide: "right",
  },
  {
    src: journal,
    alt: "2026 daily journaling agenda",
    label: "Journaling",
    caption: "that is how I take off my thoughts",
    tilt: 3,
    tape: "tr",
    pinSide: "left",
  },
];

function WashiTape({ position }: { position: "tl" | "tr" | "top" }) {
  const posStyles: Record<typeof position, React.CSSProperties> = {
    tl: { top: -7, left: 10, transform: "rotate(-10deg)" },
    tr: { top: -7, right: 10, transform: "rotate(8deg)" },
    top: { top: -7, left: "50%", transform: "translateX(-50%) rotate(-1.5deg)" },
  };

  const themeClasses = {
    tr: "bg-[rgba(235,214,165,0.82)] dark:bg-amber-400/25",
    tl: "bg-[rgba(247,207,217,0.82)] dark:bg-rose-400/25",
    top: "bg-[rgba(189,235,228,0.82)] dark:bg-emerald-400/25",
  };

  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute z-20 h-3.5 w-14 rounded-[1px] shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-colors duration-500 ${themeClasses[position]}`}
      style={posStyles[position]}
    />
  );
}

function PushPin({ side }: { side: "left" | "right" | "center" }) {
  const posClass =
    side === "left"
      ? "left-3"
      : side === "right"
        ? "right-3"
        : "left-1/2 -translate-x-1/2";

  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute -top-1.5 z-30 h-3 w-3 rounded-full bg-gradient-to-br from-[#ef4444] to-[#b91c1c] shadow-[0_2px_4px_rgba(127,29,29,0.45)] ring-1 ring-white/40 ${posClass}`}
    >
      <span className="absolute left-[3px] top-[2px] h-1 w-1 rounded-full bg-white/70" />
    </span>
  );
}

function VisionPolaroid({ shot, index }: { shot: BoardShot; index: number }) {
  const isPink = index % 2 === 0;

  return (
    <Reveal i={index}>
      <motion.figure
        initial={{ rotate: shot.tilt }}
        whileHover={{ rotate: 0, scale: 1.03, y: -3 }}
        transition={{ type: "spring", stiffness: 200, damping: 16 }}
        className="group relative mx-auto w-full max-w-[180px]"
      >
        <div className="relative flex flex-col rounded-lg bg-white dark:bg-[#1c1c1e] p-2 pb-3 shadow-[0_8px_20px_rgba(122,90,58,0.08)] dark:shadow-[0_12px_28px_rgba(0,0,0,0.45)] border border-neutral-200/70 dark:border-neutral-800 transition-colors duration-500">
          <WashiTape position={shot.tape} />
          <PushPin side={shot.pinSide} />

          <div className="relative overflow-hidden rounded-[4px] bg-[#f7f3ea] dark:bg-[#141416]">
            <img
              src={shot.src}
              alt={shot.alt}
              loading="lazy"
              className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span
              className="absolute left-1.5 top-1.5 rounded-full bg-white/90 dark:bg-[#1c1c1e]/90 px-2 py-0.5 text-[10px] text-[#0f8a7d] dark:text-[#4ade80] border border-[#0f8a7d]/15 dark:border-[#4ade80]/20 backdrop-blur-xs"
              style={{ fontFamily: "var(--font-hand)" }}
            >
              {shot.label}
            </span>
          </div>

          <figcaption
            className={`mt-1.5 px-1 text-center text-xs leading-snug transition-colors duration-500 ${
              isPink
                ? "text-[#e84a8a] dark:text-[#f472b6]"
                : "text-[#0f8a7d] dark:text-[#4ade80]"
            }`}
            style={{ fontFamily: "var(--font-hand)", fontSize: 13 }}
          >
            {shot.caption}
          </figcaption>
        </div>
      </motion.figure>
    </Reveal>
  );
}

function PaperNote({
  text,
  tilt,
  className = "",
}: {
  text: string;
  tilt: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ rotate: tilt }}
      whileHover={{ rotate: 0, scale: 1.03 }}
      className={`relative rounded-sm bg-[#f4ead7] dark:bg-[#23211e] px-2.5 py-1.5 text-center shadow-[0_4px_12px_rgba(122,90,58,0.08)] dark:shadow-[0_6px_16px_rgba(0,0,0,0.35)] border border-[#e5d6ba]/70 dark:border-neutral-700/60 transition-colors duration-500 ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -top-2 left-1/2 h-3 w-9 -translate-x-1/2 bg-[rgba(235,214,165,0.75)] dark:bg-amber-400/20"
      />
      <p
        className="text-xs leading-snug text-[#5c4833] dark:text-[#d6cbb9]"
        style={{ fontFamily: "var(--font-hand)", fontSize: 13 }}
      >
        {text}
      </p>
    </motion.div>
  );
}

function CenterBoardCard() {
  return (
    <motion.div
      initial={{ rotate: -1 }}
      whileHover={{ rotate: 0, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 200, damping: 16 }}
      className="relative mx-auto w-full max-w-[215px] rounded-md bg-white dark:bg-[#1e1e21] px-4 py-4 text-center shadow-[0_10px_24px_rgba(122,90,58,0.09)] dark:shadow-[0_14px_30px_rgba(0,0,0,0.45)] border border-neutral-200/80 dark:border-neutral-700/80 transition-colors duration-500"
    >
      <WashiTape position="top" />
      <PushPin side="center" />

      <span
        className="inline-block text-[10px] uppercase tracking-widest text-neutral-500 dark:text-neutral-400"
        style={{ fontFamily: "var(--font-sans)" }}
      >
        Fun Facts
      </span>
      <h2
        className="mt-0.5 text-2xl font-bold leading-tight text-[#0f8a7d] dark:text-[#4ade80] transition-colors duration-500"
        style={{ fontFamily: "var(--font-hand)" }}
      >
        About Me <span className="text-[#e84a8a] dark:text-[#f472b6]">✦</span>
      </h2>
      <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600 dark:text-slate-300">
        Designer &amp; CS soul — learning, building &amp; enjoying the little moments.
      </p>
    </motion.div>
  );
}

function MyStoryCard() {
  return (
    <Reveal className="h-full">
      <div
        id="story"
        className="relative flex h-full flex-col justify-between rounded-3xl bg-[#fffcf6] dark:bg-[#161618] border border-[rgba(122,90,58,0.12)] dark:border-neutral-800/80 p-6 md:p-9 shadow-[0_8px_30px_rgba(122,90,58,0.03)] dark:shadow-[0_20px_45px_rgba(0,0,0,0.4)] overflow-hidden transition-all duration-500"
      >
        {/* Washi Tape Corner Decor */}
        <div className="absolute -top-3 right-10 w-20 h-5 bg-[#bdebe4]/60 dark:bg-emerald-500/20 rotate-[6deg] transition-colors" />

        <div className="relative z-10">
          <div
            className="flex items-center gap-1.5 text-sm font-bold text-[#0f8a7d] dark:text-[#4ade80]"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            <Smile className="h-4 w-4 text-[#e84a8a] dark:text-[#f472b6]" /> My Story 📖
          </div>

          <p
            className="mt-5 text-xl leading-relaxed text-slate-800 dark:text-slate-200 md:text-2xl md:leading-[1.55] font-bold transition-colors"
            style={{ fontFamily: "var(--font-hand)", fontWeight: 550 }}
          >
            While I may be a junior with limited experience, I have the passion for
            design and a drive to learn and grow. I'm not afraid to bring fresh
            perspectives and creativity to the table, and I'm committed to
            constantly improving my skills.
            <br />
            <br />
            I know it may be a challenge to take a chance on me, but I believe that
            with my potential and dedication, I can become{" "}
            <span className="text-[#e84a8a] dark:text-[#f472b6] italic">
              the best junior designer you could hire
            </span>
            ;
          </p>
        </div>

        {/* Resume Interactive Sticker Component */}
        <div className="relative z-10 mt-8 flex justify-start">
          <motion.a
            href="https://drive.google.com/file/d/1iDVFZQehQr8bn4UGZtAfmq1L0EgBXUSb/view?usp=sharing"
            download=""
            initial={{ rotate: -2 }}
            whileHover={{ rotate: 1, scale: 1.04, y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="relative inline-flex items-center gap-3.5 bg-[#fff3a8] dark:bg-amber-500/10 border-2 border-dashed border-[#b48912]/40 dark:border-amber-500/30 px-5 py-3 rounded-xl shadow-xs cursor-pointer group z-20 transition-all duration-500"
          >
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4.5 bg-[#e84a8a]/20 dark:bg-rose-500/20 rotate-[1deg] pointer-events-none transition-colors" />

            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white dark:bg-neutral-800 text-[#b48912] dark:text-[#fbbf24] shadow-3xs group-hover:scale-105 transition-all">
              <Download
                className="h-4 w-4 animate-bounce"
                style={{ animationDuration: "2.5s" }}
              />
            </span>

            <div className="text-left">
              <span
                className="block text-base font-bold text-slate-800 dark:text-slate-200 leading-none transition-colors"
                style={{ fontFamily: "var(--font-hand)", fontSize: 17 }}
              >
                Grab my Resume? 📄
              </span>
              <span className="text-[11px] text-[#b48912]/90 dark:text-amber-500/80 font-mono font-bold mt-0.5 block transition-colors">
                // Click to download PDF
              </span>
            </div>
          </motion.a>
        </div>
      </div>
    </Reveal>
  );
}

export function BehindThePixels() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl px-4 py-10 md:py-14 sm:px-6"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.15fr] items-stretch">
        {/* Left: My Story + Resume */}
        <MyStoryCard />

        {/* Right: Compact About Me Vision Board */}
        <div className="relative overflow-hidden rounded-3xl px-4 py-7 sm:px-6 sm:py-8 bg-[#faf5eb] dark:bg-[#161618] border border-[rgba(122,90,58,0.12)] dark:border-neutral-800/70 shadow-[0_8px_28px_rgba(122,90,58,0.04)] transition-colors duration-500 flex items-center justify-center">
          {/* Minimal corner doodles */}
          <Sparkles
            aria-hidden
            className="pointer-events-none absolute left-5 top-5 h-4 w-4 text-[#e84a8a]/35 dark:text-[#f472b6]/25"
          />
          <Star
            aria-hidden
            className="pointer-events-none absolute right-6 bottom-5 h-4 w-4 text-[#0f8a7d]/35 dark:text-[#4ade80]/25"
            strokeWidth={1.5}
          />

          {/* Mobile / Tablet compact layout */}
          <div className="relative z-10 flex w-full flex-col items-center gap-5 md:hidden">
            <CenterBoardCard />

            <div className="grid w-full max-w-sm grid-cols-2 gap-3">
              {shots.map((shot, i) => (
                <VisionPolaroid key={shot.label} shot={shot} index={i} />
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <PaperNote text="Keep learning, keep growing." tilt={-2} />
              <PaperNote text="Do more of what you love." tilt={2} />
            </div>
          </div>

          {/* Desktop Vision Board Collage */}
          <div className="relative z-10 mx-auto hidden w-full max-w-xl md:block py-1">
            {/* Red thread connecting the pushpins */}
            <svg
              aria-hidden
              viewBox="0 0 600 460"
              fill="none"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              preserveAspectRatio="none"
            >
              <path
                d="M 155 28 L 445 28 L 300 175 L 155 285 L 445 285"
                stroke="#dc2626"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-70 dark:opacity-60"
              />
            </svg>

            <div className="relative z-20 grid grid-cols-[1fr_auto_1fr] items-center gap-x-3 gap-y-4">
              {/* Row 1: Events (left), Note (center), Space Apps (right) */}
              <div className="justify-self-center">
                <VisionPolaroid shot={shots[0]} index={0} />
              </div>

              <div className="flex flex-col items-center gap-3 self-start pt-3">
                <PaperNote text="Keep learning, keep growing." tilt={-2.5} />
              </div>

              <div className="justify-self-center">
                <VisionPolaroid shot={shots[1]} index={1} />
              </div>

              {/* Row 2: Center About Me card */}
              <div className="col-span-3 -my-4 justify-self-center z-30">
                <CenterBoardCard />
              </div>

              {/* Row 3: Coding (left), Note (center), Journaling (right) */}
              <div className="justify-self-center">
                <VisionPolaroid shot={shots[2]} index={2} />
              </div>

              <div className="flex flex-col items-center gap-2 self-end pb-3">
                <PaperNote text="Do more of what you love." tilt={2} />
                <span
                  className="text-xs italic text-[#7a5a3a]/75 dark:text-[#d6cbb9]/70"
                  style={{ fontFamily: "var(--font-hand)", fontSize: 12.5 }}
                >
                  cherish the little moments
                </span>
              </div>

              <div className="justify-self-center">
                <VisionPolaroid shot={shots[3]} index={3} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
