import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import ParticleCanvas from "./ParticleCanvas.jsx";

const PHRASES = [
  "React & Modern Web Apps",
  "Clean. Responsive. Elegant.",
  "UI/UX mit Liebe zum Detail",
];

function useTyping(phrases, typeSpeed = 70, deleteSpeed = 35, pause = 1800) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index % phrases.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            deleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1)
          );
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, phrases, typeSpeed, deleteSpeed, pause]);

  return text;
}

const TECHS = ["Typescript", "React.js", "Tailwind"];

export default function Hero() {
  const typed = useTyping(PHRASES);

  return (
    <section
      id="home"
      className="px-6 md:pl-[120px] md:pr-[60px] min-h-screen flex items-center justify-start relative overflow-hidden"
    >
      {/* Interactive particle canvas layer */}
      <div className="absolute inset-0 z-[1]">
        <ParticleCanvas />
      </div>

      <div className="w-full md:max-w-[600px] relative z-[5]">
        <motion.div
          initial={{ opacity: 0, filter: "blur(12px)", y: 30 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="mb-5"
        >
          <span className="font-mono text-xs text-[var(--text-muted)] tracking-[0.2em] uppercase">
            ✦ Available for work
          </span>
        </motion.div>

        <div>
          <motion.h1
            initial={{ opacity: 0, y: 50, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold text-[var(--text-primary)]"
            style={{
              fontSize: "clamp(32px, 6vw, 62px)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Frontend
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, x: -80, rotate: -4 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="font-extrabold text-[var(--text-secondary)] mb-6"
            style={{
              fontSize: "clamp(32px, 6vw, 62px)",
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Developer
          </motion.h1>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mb-3"
        >
          <span className="font-mono text-[15px] text-[var(--text-secondary)] tracking-[0.1em]">
            {typed}
            <span className="ml-1 inline-block animate-pulse">_</span>
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mb-7 w-full max-w-[460px]"
        >
          <p className="text-sm text-[var(--text-secondary)] leading-[1.9] tracking-[0.01em]">
            Ich entwickle moderne Websites mit cleanem, responsivem und
            elegantem Design. Ideen und Designs verwandle ich in digitale
            Erlebnisse, die begeistern und einfach zu bedienen sind.
          </p>
        </motion.div>

        <div className="flex gap-2 flex-wrap mb-7">
          {TECHS.map((t, i) => (
            <motion.span
              key={t}
              initial={{ opacity: 0, y: 25, scale: 0.85 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.75 + i * 0.12 }}
              className="font-mono text-[11px] text-[var(--text-secondary)] border border-[var(--border)] rounded-full px-3 py-[5px] bg-[var(--bg-card)]"
            >
              {t}
            </motion.span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col gap-1.5"
        >
          <span className="font-mono text-[13px] text-[var(--text-muted)]">
            ↓ explore my work below
          </span>
          <span className="font-mono text-[13px] text-[var(--text-muted)]">
            ↗ open to full-time &amp; freelance opportunities
          </span>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
      >
        <div className="flex items-center justify-center gap-2 animate-bounce">
          <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--text-muted)]">
            Scroll
          </span>
          <span className="text-base text-[var(--text-secondary)] leading-none">↓</span>
        </div>
      </motion.div>
    </section>
  );
}
