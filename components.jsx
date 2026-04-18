/* global React, framerMotion, lucide */
const { useRef, useEffect, useState } = React;
const { motion, useInView, useScroll, useTransform } = framerMotion;
const { ArrowRight, Check } = lucide;

/* ---------- WordsPullUp ---------- */
function WordsPullUp({ text, className = "", style = {}, delay = 0, showAsterisk = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const words = text.split(" ");
  return (
    <span ref={ref} className={className} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1;
        return (
          <span key={i} className="inline-block overflow-visible" style={{ marginRight: "0.22em" }}>
            <motion.span
              className="inline-block relative"
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ duration: 0.8, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <span key="w">{word}</span>
              {showAsterisk && isLast ? (
                <span
                  key="ast"
                  className="absolute"
                  style={{
                    top: "0.65em",
                    right: "-0.3em",
                    fontSize: "0.31em",
                    lineHeight: 1,
                  }}
                >
                  *
                </span>
              )}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/* ---------- WordsPullUpMultiStyle ---------- */
function WordsPullUpMultiStyle({ segments, className = "", wordDelay = 0.08 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });

  // Flatten into word list with per-word className
  const allWords = [];
  segments.forEach((seg, segIdx) => {
    const parts = seg.text.split(" ").filter(Boolean);
    parts.forEach((w, idx) => {
      allWords.push({
        word: w,
        className: seg.className || "",
        // add trailing space except on the very last word of very last segment
        trailing: !(segIdx === segments.length - 1 && idx === parts.length - 1),
      });
    });
  });

  return (
    <span ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {allWords.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden" style={{ marginRight: w.trailing ? "0.22em" : 0 }}>
          <motion.span
            className={`inline-block ${w.className}`}
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.8, delay: i * wordDelay, ease: [0.16, 1, 0.3, 1] }}
          >
            {w.word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ---------- AnimatedLetter (scroll-linked opacity) ---------- */
function AnimatedLetter({ char, progress, charProgress }) {
  const opacity = useTransform(
    progress,
    [Math.max(0, charProgress - 0.1), charProgress + 0.05],
    [0.2, 1]
  );
  return <motion.span style={{ opacity }}>{char}</motion.span>;
}

function ScrollRevealText({ text, className = "", style = {} }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });
  const chars = text.split("");
  return (
    <p ref={ref} className={className} style={style}>
      {chars.map((c, i) => (
        <AnimatedLetter
          key={i}
          char={c}
          progress={scrollYProgress}
          charProgress={i / chars.length}
        />
      ))}
    </p>
  );
}

/* ---------- Navbar ---------- */
function Navbar() {
  const [hovered, setHovered] = useState(null);
  const items = ["Our story", "Collective", "Workshops", "Programs", "Inquiries"];
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
      <nav className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 md:py-3 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
        {items.map((item, i) => (
          <a
            key={item}
            href="#"
            className="text-[10px] sm:text-xs md:text-sm tracking-wide whitespace-nowrap transition-colors"
            style={{
              color: hovered === i ? "#E1E0CC" : "rgba(225, 224, 204, 0.8)",
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {item}
          </a>
        ))}
      </nav>
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="h-screen w-full p-4 md:p-6">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden bg-[#0a0a0a]">
        {/* Background video */}
        <video
          className="absolute inset-0 w-full h-full object-cover"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_170732_8a9ccda6-5cff-4628-b164-059c500a2b41.mp4"
          autoPlay
          loop
          muted
          playsInline
        />
        {/* Noise overlay */}
        <div className="noise-overlay absolute inset-0 opacity-[0.7] mix-blend-overlay pointer-events-none" />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />

        <Navbar />

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 px-5 sm:px-8 md:px-12 pb-4 md:pb-6">
          <div className="grid grid-cols-12 gap-4 md:gap-8 items-end">
            {/* Heading */}
            <div className="col-span-12 md:col-span-8 relative">
              <h1
                className="font-medium"
                style={{
                  color: "#E1E0CC",
                  lineHeight: 0.85,
                  letterSpacing: "-0.07em",
                }}
              >
                <span className="block text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw]">
                  <WordsPullUp text="Prisma" showAsterisk={true} />
                </span>
              </h1>
            </div>

            {/* Right column: description + CTA */}
            <div className="col-span-12 md:col-span-4 flex flex-col gap-5 sm:gap-6 md:pb-8">
              <motion.p
                className="text-xs sm:text-sm md:text-base"
                style={{
                  color: "rgba(222, 219, 200, 0.7)",
                  lineHeight: 1.2,
                }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                Prisma is a worldwide network of visual artists, filmmakers and storytellers bound not by place, status or labels but by passion and hunger to unlock potential through our unique perspectives.
              </motion.p>

              <motion.button
                className="group inline-flex items-center gap-2 hover:gap-3 transition-all bg-primary rounded-full pl-5 pr-1 py-1 self-start"
                style={{ color: "#0a0a0a" }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="font-medium text-sm sm:text-base">Join the lab</span>
                <span className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center transition-transform group-hover:scale-110">
                  <ArrowRight size={16} color="#E1E0CC" strokeWidth={1.75} />
                </span>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <section className="bg-black py-20 sm:py-28 md:py-36 px-4 md:px-6">
      <div className="bg-[#101010] rounded-2xl md:rounded-[2rem] max-w-6xl mx-auto px-6 sm:px-10 md:px-16 py-16 sm:py-20 md:py-28 text-center">
        <div className="text-[10px] sm:text-xs tracking-[0.15em] uppercase mb-8 sm:mb-10" style={{ color: "#DEDBC8" }}>
          Visual arts
        </div>

        <h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl max-w-3xl mx-auto"
          style={{
            color: "#E1E0CC",
            lineHeight: 0.92,
            letterSpacing: "-0.02em",
          }}
        >
          <WordsPullUpMultiStyle
            segments={[
              { text: "I am Marcus Chen,", className: "font-normal" },
              { text: "a self-taught director.", className: "italic font-serif" },
              { text: "I have skills in color grading, visual effects, and narrative design.", className: "font-normal" },
            ]}
          />
        </h2>

        <div className="mt-10 sm:mt-14 md:mt-16 max-w-2xl mx-auto">
          <ScrollRevealText
            text="Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals."
            className="text-xs sm:text-sm md:text-base leading-relaxed"
            style={{ color: "#DEDBC8" }}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Feature cards ---------- */
function CardWrapper({ index, children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.95, opacity: 0 }}
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
      transition={{ duration: 0.9, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function VideoCard({ index }) {
  return (
    <CardWrapper index={index} className="relative rounded-2xl overflow-hidden bg-[#212121] lg:h-full min-h-[360px]">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
      <div className="absolute bottom-5 left-5 right-5">
        <p className="text-lg sm:text-xl font-medium" style={{ color: "#E1E0CC" }}>
          Your creative<br />canvas.
        </p>
      </div>
    </CardWrapper>
  );
}

function FeatureCard({ index, number, title, items, iconUrl }) {
  return (
    <CardWrapper index={index} className="relative rounded-2xl bg-[#212121] lg:h-full min-h-[360px] p-5 sm:p-6 flex flex-col">
      <div className="flex items-start justify-between">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-black/40">
          <img src={iconUrl} alt="" className="w-full h-full object-cover" />
        </div>
        <span className="text-xs text-gray-500 font-mono">{number}</span>
      </div>

      <h3 className="mt-5 sm:mt-6 text-lg sm:text-xl font-medium" style={{ color: "#E1E0CC" }}>
        {title}
      </h3>

      <ul className="mt-4 flex-1 space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-400 leading-snug">
            <Check size={14} className="mt-0.5 shrink-0" style={{ color: "#DEDBC8" }} strokeWidth={2.25} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <a href="#" className="mt-6 inline-flex items-center gap-2 text-xs sm:text-sm group" style={{ color: "#DEDBC8" }}>
        Learn more
        <span className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowRight size={14} style={{ transform: "rotate(-45deg)" }} strokeWidth={1.75} />
        </span>
      </a>
    </CardWrapper>
  );
}

/* ---------- Features ---------- */
function Features() {
  return (
    <section className="relative min-h-screen bg-black px-4 md:px-6 py-20 md:py-28">
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal max-w-3xl mb-16 sm:mb-20 md:mb-24" style={{ lineHeight: 1.15, letterSpacing: "-0.01em" }}>
          <span className="block">
            <WordsPullUpMultiStyle
              segments={[{ text: "Studio-grade workflows for visionary creators.", className: "" }]}
              className="!justify-start"
            />
          </span>
          <span className="block text-gray-500">
            <WordsPullUpMultiStyle
              segments={[{ text: "Built for pure vision. Powered by art.", className: "" }]}
              className="!justify-start"
            />
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 lg:h-[480px] gap-3 sm:gap-2 md:gap-1">
          <VideoCard index={0} />
          <FeatureCard
            index={1}
            number="01"
            title="Project Storyboard."
            iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85"
            items={[
              "Scene-by-scene shot planning with live previews.",
              "Drag-and-drop sequence arrangement.",
              "Frame references from your moodboard.",
              "Export cut lists directly to editors.",
            ]}
          />
          <FeatureCard
            index={2}
            number="02"
            title="Smart Critiques."
            iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85"
            items={[
              "AI-assisted analysis of pacing and composition.",
              "Leave creative notes pinned to the exact frame.",
              "Integrates with the tools your team already uses.",
            ]}
          />
          <FeatureCard
            index={3}
            number="03"
            title="Immersion Capsule."
            iconUrl="https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85"
            items={[
              "Silence notifications across every device.",
              "Ambient soundscapes tuned for deep focus.",
              "Syncs to your schedule and calendar blocks.",
            ]}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- App ---------- */
function App() {
  return (
    <div className="bg-black min-h-screen" style={{ color: "#E1E0CC" }}>
      <Hero />
      <About />
      <Features />
      <footer className="bg-black py-12 px-6 text-center text-xs text-gray-600">
        © Prisma Collective
      </footer>
    </div>
  );
}

Object.assign(window, { App });
