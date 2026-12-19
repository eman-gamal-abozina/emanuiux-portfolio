import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import portrait from "@/assets/me2.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center px-4 py-24 md:py-32">

      {/* doodles - شخبطات متحركة بلطف حول الشاشة مع دعم درجات النيون في الليل */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div
          className="absolute left-[6%] top-[16%] text-[#e84a8a] dark:text-[#f472b6] animate-pulse transition-colors"
          style={{ fontFamily: "var(--font-hand)", fontSize: "2rem", animationDuration: "3s" }}
        >
          ✿
        </div>

        <div
          className="absolute right-[10%] top-[18%] text-[#0f8a7d] dark:text-[#4ade80] animate-bounce transition-colors"
          style={{ fontSize: "2rem", animationDuration: "4s" }}
        >
          ☆
        </div>

        <div
          className="absolute left-[10%] bottom-[18%] text-[#e84a8a] dark:text-[#f472b6] animate-pulse transition-colors"
          style={{ fontFamily: "var(--font-hand)", fontSize: "2rem", animationDuration: "2.5s" }}
        >
          ♥
        </div>

        <div
          className="absolute right-[14%] bottom-[14%] text-[#0f8a7d] dark:text-[#4ade80] opacity-80 dark:opacity-60 transition-all"
        >
          ✦
        </div>
      </div>

      {/* الحاوية الرئيسية: تحولت إلى Grid يفتح يمين وشمال في الشاشات الكبيرة */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-items-center z-10">

        {/* الجانب الأيسر (أو الأول في الموبايل): نص كبير وواضح مباشرة على الخلفية */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 120 }}
          className="relative max-w-xl w-full lg:order-1 text-center lg:text-left"
        >
          <span
            className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f6f4] dark:bg-[#4ade80]/10 border border-[#0f8a7d]/20 dark:border-[#4ade80]/25 px-3.5 py-1 text-xs font-bold text-[#0f8a7d] dark:text-[#4ade80] transition-colors"
            style={{ fontFamily: "var(--font-hand)", fontSize: 14 }}
          >
            ✦ Product &amp; UI/UX Designer
          </span>

          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.12] text-slate-900 dark:text-slate-100 transition-colors">
            Turning complex ideas into{" "}
            <span className="relative inline-block text-[#e84a8a] dark:text-[#f472b6]">
              clear, human
              <span
                aria-hidden
                className="pointer-events-none absolute -bottom-1 left-0 right-0 h-2 rounded-full bg-[#fff3a8]/80 dark:bg-[#f472b6]/20 -z-10"
              />
            </span>{" "}
            experiences.
          </h1>

          <p className="mt-5 text-slate-600 dark:text-slate-300 text-base sm:text-lg md:text-[1.15rem] leading-relaxed max-w-xl mx-auto lg:mx-0 font-sans transition-colors">
            I blend user research, clean visual design, and a CS background to design
            intuitive web &amp; mobile products — from first sketch to dev handoff.
          </p>

          <p
            className="mt-4 text-[#0f8a7d] dark:text-[#4ade80] text-lg md:text-xl font-bold transition-colors"
            style={{ fontFamily: "var(--font-hand)" }}
          >
            welcome to my little scrapbook ✨
          </p>

          {/* أزرار التفاعل */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-3.5 mt-7">
              <a
                href="#projects"
                className="
                  group
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-[#0f8a7d]
                  dark:bg-[#4ade80]
                  px-6
                  py-2.5
                  text-white
                  dark:text-[#0b2512]
                  text-base
                  font-semibold
                  shadow-xs
                  whitespace-nowrap
                  hover:scale-[1.03]
                  transition-all
                "
                style={{ fontFamily: "var(--font-hand)" }}
              >
                View My Work
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#story"
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-[#e84a8a]/20
                  dark:border-neutral-800
                  bg-white
                  dark:bg-[#27272a]
                  px-6
                  py-2.5
                  text-slate-700
                  dark:text-slate-300
                  text-base
                  font-semibold
                  whitespace-nowrap
                  hover:bg-[#fff6f9]
                  dark:hover:bg-neutral-800
                  transition-colors
                "
                style={{ fontFamily: "var(--font-hand)" }}
              >
                <Sparkles className="w-4 h-4 text-[#e84a8a] dark:text-[#f472b6] transition-colors" />
                Read My Story
              </a>
            </div>
        </motion.div>

        {/* الجانب الأيمن: يحتوي على شريطة الاسم، الصورة، والعبارة السفلية مجمعين معاً */}
        <div className="flex flex-col items-center w-full max-w-sm lg:order-2">
          
          {/* sticky note - شريطة الاسم بقيت في مكانها فوق الصورة تماماً */}
          <motion.div
            initial={{ opacity: 0, y: -20, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -4 }}
            transition={{ duration: 0.6 }}
            className="relative z-20 mb-8"
          >
            <div className="absolute -top-2 left-12 w-16 h-5 bg-[#f7d77f]/60 dark:bg-amber-500/30 rotate-[--8deg] rounded-xs transition-colors" />
            <div className="bg-[#fff3a8] dark:bg-[#eab308]/20 border dark:border-amber-500/30 px-6 py-3 md:px-8 md:py-4 rounded-xl shadow-[0_4px_12px_rgba(122,90,58,0.05)] dark:shadow-[0_8px_25px_rgba(0,0,0,0.3)] transition-all">
              <p
                className="text-[#0f8a7d] dark:text-[#4ade80] text-3xl md:text-4xl font-bold transition-colors whitespace-nowrap"
                style={{ fontFamily: "var(--font-hand)", fontWeight: 4 }}
              >
                hey, i'm eman ✨
              </p>
            </div>
          </motion.div>

          {/* polaroid - كارت الصورة الشخصية */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            whileHover={{
              rotate: 1,
              scale: 1.03,
            }}
            transition={{
              type: "spring",
              stiffness: 140,
              damping: 14
            }}
            className="
              relative
              bg-white
              dark:bg-[#1c1c1e]
              p-3
              pb-6
              md:p-4
              md:pb-7
              rounded-xl
              shadow-[0_20px_40px_rgba(122,90,58,0.08)]
              dark:shadow-[0_25px_50px_rgba(0,0,0,0.5)]
              border border-neutral-100
              dark:border-neutral-800
              w-full
              transition-colors
              duration-500
            "
          >
            <div className="absolute -top-2.5 left-8 h-4.5 w-20 bg-[#f7cfd9]/70 dark:bg-rose-500/20 rotate-[-8deg] rounded-xs transition-colors" />
            <div className="absolute -top-2.5 right-8 h-4.5 w-18 bg-[#bdebe4]/70 dark:bg-emerald-500/20 rotate-[6deg] rounded-xs transition-colors" />

            <div className="overflow-hidden rounded-lg bg-[#fdfaf3] dark:bg-[#141416] transition-colors">
              <img
                src={portrait}
                alt="Eman"
                className="w-full aspect-[4.5/6.9] object-cover"
              />
            </div>

            <p
              className="text-center mt-4 md:mt-5 text-[#0f8a7d] dark:text-[#4ade80] text-2xl md:text-3xl font-bold transition-colors"
              style={{ fontFamily: "var(--font-hand)" }}
            >
              Junior UX/UI Designer🎨
            </p>
          </motion.div>

          {/* bottom note - العبارة الأخيرة نزلت تحت صورتك بالظبط وبنفس الستايل */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-6 md:mt-8 text-[#0f8a7d] dark:text-[#4ade80] text-center px-4 transition-colors"
            style={{
              fontFamily: "var(--font-hand)",
              fontSize: "1.25rem",
              fontWeight: 400
            }}
          >
            <p>a designer who collects memories, ideas & tiny details ♡</p>
          </motion.p>

        </div>

      </div>
    </section>
  );
}