import { motion } from "framer-motion";
import {
  Code2,
  PackageCheck,
  Palette,
  PenTool,
  Search,
  Server,
  Sparkles,
  Star,
  Heart
} from "lucide-react";
import { Reveal } from "./Reveal";

const skills = [
  "UX Audit",
  "UX Research",
  "Competitive Analysis",
  "User Flow",
  "Prototyping",
  "Design System",
  "Auto Layout",
];

const stacks = [
  {
    label: "Design ",
    icon: Palette,
    items: ["Figma","Canva","Photoshop"],
    bg: "bg-[#fff6f9] dark:bg-rose-500/10",
    border: "border-[#e84a8a]/20 dark:border-rose-500/30",
    text: "text-[#e84a8a] dark:text-[#f472b6]"
  },
  {
    label: "Frontend ",
    icon: Code2,
    items: ["HTML", "CSS", "JavaScript"],
    bg: "bg-[#e6f6f4] dark:bg-emerald-500/10",
    border: "border-[#0f8a7d]/20 dark:border-emerald-500/30",
    text: "text-[#0f8a7d] dark:text-[#4ade80]"
  },
  {
    label: "Backend & DB ",
    icon: Server,
    items: ["Node.js", "Express.js", "MongoDB", "SQL"],
    bg: "bg-[#fdf8e6] dark:bg-amber-500/10",
    border: "border-[#b48912]/20 dark:border-amber-500/30",
    text: "text-[#b48912] dark:text-[#fbbf24]"
  },
];

const milestones = [
  {
    icon: Search,
    title: "Discovery & Research",
    meta: "Understanding your users, goals & pain points.",
  },
  {
    icon: PenTool,
    title: "Sketch & Wireframes",
    meta: "Mapping user flows & clear screen structure.",
  },
  {
    icon: Palette,
    title: "Visual UI Design",
    meta: "Crafting clean interfaces & interactive prototypes.",
  },
  {
    icon: PackageCheck,
    title: "Developer Handoff",
    meta: "Organized Figma specs & assets ready to build.",
  },
];

export function BentoGrid() {
  return (
    <section id="bento" className="relative mx-auto max-w-7xl px-4 py-24 md:py-32 sm:px-6">
      
      {/* Section Header */}
      <Reveal>
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span 
            className="inline-flex items-center gap-2 rounded-full bg-[#e6f6f4] dark:bg-[#4ade80]/10 border border-[#0f8a7d]/20 dark:border-[#4ade80]/30 px-4 py-1.5 text-sm font-medium text-[#0f8a7d] dark:text-[#4ade80] transition-colors"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            ✦ My Constellation ✦
          </span>
          <h2 
            className="mt-4 text-4xl font-bold tracking-tight md:text-5xl text-[#0f8a7d] dark:text-[#4ade80] transition-colors"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            A mind mapped in <span className="text-[#e84a8a] dark:text-[#f472b6] italic">pixels & logic</span>
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400 font-sans transition-colors">
            The core skills, technical tools, and defining milestones that shape my creative workflow.
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-6">
        
        {/* CARD A — Skills & Notes */}
        <Reveal i={0} className="md:col-span-3">
          <div className="relative h-full rounded-2xl bg-[#fff3a8]/40 dark:bg-amber-500/5 border border-[#f7d77f]/40 dark:border-amber-500/20 p-6 md:p-8 shadow-[0_8px_20px_rgba(122,90,58,0.03)] dark:shadow-none overflow-hidden transition-all duration-500">
            {/* Sticky Tape Decor */}
            <div className="absolute -top-2 left-10 w-16 h-4 bg-[#e84a8a]/15 dark:bg-rose-500/10 rotate-[-4deg]" />
            
            <div className="relative">
              <div 
                className="flex items-center gap-1.5 text-sm font-bold text-[#b48912] dark:text-[#fbbf24]"
                style={{ fontFamily: "var(--font-hand)" }}
              >
                <Star className="h-4 w-4 text-[#b48912] dark:text-[#fbbf24]" /> Skills & Expertise
              </div>
              
              <h3 
                className="mt-4 text-2xl font-bold text-slate-800 dark:text-slate-200 leading-tight transition-colors"
                style={{ fontFamily: "var(--font-hand)", fontSize: 25 }}
              >
                Crafting clarity where design meets cognition.
              </h3>
              
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 font-sans transition-colors">
                The absolute core pillars I rely on to simplify highly complex user friction into natural, intuitive digital interactions.
              </p>
              
              <div className="mt-6 flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-white dark:bg-[#27272a] border border-[#f7d77f]/60 dark:border-neutral-800 px-3.5 py-1 text-xs font-semibold text-slate-700 dark:text-slate-300 shadow-2xs transition-all hover:-translate-y-0.5"
                    style={{ fontFamily: "var(--font-hand)", fontSize: 15 }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* CARD B — Technical Tools Stack */}
        <Reveal i={1} className="md:col-span-3">
          <div className="relative h-full rounded-2xl bg-white dark:bg-[#1c1c1e] border border-neutral-100 dark:border-neutral-800/80 p-6 md:p-8 shadow-[0_8px_25px_rgba(122,90,58,0.03)] dark:shadow-[0_15px_30px_rgba(0,0,0,0.3)] transition-all duration-500">
            <div 
              className="flex items-center gap-1.5 text-sm font-bold text-[#0f8a7d] dark:text-[#4ade80]"
              style={{ fontFamily: "var(--font-hand)" }}
            >
              <Heart className="h-4 w-4 text-[#e84a8a]/60 dark:text-[#f472b6]/60" /> Essential Stacks
            </div>
            
            <h3 
              className="mt-3 text-2xl font-bold text-slate-800 dark:text-slate-200 transition-colors"
              style={{ fontFamily: "var(--font-hand)", fontSize: 25 }}
            >
              Tools & frameworks
            </h3>
            
            <div className="mt-5 space-y-3.5">
              {stacks.map((g) => (
                <div
                  key={g.label}
                  className={`rounded-xl border ${g.border} ${g.bg} p-3.5 transition-all duration-500`}
                >
                  <div className={`flex items-center gap-1.5 text-sm font-bold ${g.text}`} style={{ fontFamily: "var(--font-hand)" }}>
                    <g.icon className="h-4 w-4" />
                    {g.label}
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <span
                        key={it}
                        className="inline-flex items-center gap-1 rounded-lg bg-white/80 dark:bg-neutral-900/80 px-2.5 py-0.5 text-xs font-bold text-slate-700 dark:text-slate-300 shadow-2xs border border-neutral-100 dark:border-neutral-800 transition-colors"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0f8a7d]/50 dark:bg-[#4ade80]/50" />
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* CARD C — Design Process Boxed Workflow */}
        <Reveal i={2} className="md:col-span-6">
          <div className="relative rounded-2xl bg-white dark:bg-[#1c1c1e] border border-neutral-100 dark:border-neutral-800/80 p-6 md:p-8 shadow-[0_8px_25px_rgba(122,90,58,0.03)] dark:shadow-[0_15px_30px_rgba(0,0,0,0.3)] transition-all duration-500">
            
            {/* Binder Rings Decor */}
            <div className="absolute right-6 top-4 flex gap-1.5">
              <span className="block h-2 w-2 rounded-full bg-[#0f8a7d]/20 dark:bg-[#4ade80]/20" />
              <span className="block h-2 w-2 rounded-full bg-[#0f8a7d]/20 dark:bg-[#4ade80]/20" />
            </div>

            <div className="relative z-10 max-w-2xl">
              <div 
                className="flex items-center gap-1.5 text-sm font-bold text-[#e84a8a] dark:text-[#f472b6]"
                style={{ fontFamily: "var(--font-hand)" }}
              >
                <Star className="h-4 w-4 text-[#e84a8a] dark:text-[#f472b6]" /> Design Process
              </div>
              <h3 
                className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-200 transition-colors"
                style={{ fontFamily: "var(--font-hand)", fontSize: 28 }}
              >
                From idea to handoff ✨
              </h3>
              <p className="mt-1.5 text-sm md:text-base text-slate-600 dark:text-slate-400 font-sans transition-colors">
                A clear 4-step workflow from understanding your users to handing off dev-ready designs.
              </p>
            </div>

            <div className="relative mt-8">
              {/* Dashed Connector Line linking the step boxes */}
              <div
                aria-hidden
                className="absolute left-8 right-8 top-1/2 -translate-y-1/2 border-t-2 border-dashed border-[#0f8a7d]/30 dark:border-[#4ade80]/25 hidden md:block"
              />
              <div
                aria-hidden
                className="absolute top-6 bottom-6 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-[#0f8a7d]/25 dark:border-[#4ade80]/20 md:hidden"
              />

              <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 relative z-10">
                {milestones.map((m, i) => (
                  <li
                    key={m.title}
                    className="relative flex flex-col rounded-2xl bg-[#fbf8f2] dark:bg-neutral-900/80 border border-[#0f8a7d]/15 dark:border-neutral-800 p-5 shadow-[0_6px_18px_rgba(122,90,58,0.04)] dark:shadow-none hover:border-[#0f8a7d]/40 dark:hover:border-[#4ade80]/30 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e6f6f4] dark:bg-neutral-800 border border-[#0f8a7d]/25 dark:border-neutral-700 shadow-2xs">
                        <m.icon className="h-5 w-5 text-[#0f8a7d] dark:text-[#4ade80]" />
                      </span>
                      <span className="rounded-full bg-[#fff0f5] dark:bg-[#f472b6]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#e84a8a] dark:text-[#f472b6] font-mono">
                        STEP 0{i + 1}
                      </span>
                    </div>

                    <div
                      className="font-bold leading-snug text-slate-800 dark:text-slate-100 text-xl transition-colors"
                      style={{ fontFamily: "var(--font-hand)" }}
                    >
                      {m.title}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 font-sans transition-colors">
                      {m.meta}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>

    </section>
  );
}