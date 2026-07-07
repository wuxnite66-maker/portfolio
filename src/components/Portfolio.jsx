import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowRight, Award } from "lucide-react";

const PROJECTS = [
  {
    title: "Chen's Cooking",
    desc: "Moderne Restaurant-Website mit Speisekarte, Galerie und Kontakt — clean, schnell und komplett responsiv.",
    img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1200&auto=format&fit=crop",
    live: "https://chens-cooking.vercel.app",
    tags: ["React", "Tailwind", "Vercel"],
  },
  {
    title: "Fratelli d'Italia",
    desc: "Italienische Restaurant-Website mit Online-Reservierung, E-Mail-Bestätigung und Google-Kalender-Integration.",
    img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1200&auto=format&fit=crop",
    live: "https://fratelli-ditalia.vercel.app",
    tags: ["Next.js", "Resend", "Google Calendar"],
  },
  {
    title: "Portfolio Website",
    desc: "Dieses Portfolio — dunkles Monochrom-Design mit Partikel-Canvas, Typing-Effekt und Framer-Motion-Animationen.",
    img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
    live: "#home",
    tags: ["React", "Framer Motion", "Canvas"],
  },
];

const CERTIFICATES = [
  { title: "Frontend Development", org: "Zertifikat — Platzhalter", year: "2025" },
  { title: "React & Modern JavaScript", org: "Zertifikat — Platzhalter", year: "2025" },
  { title: "Responsive Web Design", org: "Zertifikat — Platzhalter", year: "2024" },
];

const STACK = [
  { name: "HTML5", icon: "html5/html5-original.svg" },
  { name: "CSS3", icon: "css3/css3-original.svg" },
  { name: "JavaScript", icon: "javascript/javascript-original.svg" },
  { name: "TypeScript", icon: "typescript/typescript-original.svg" },
  { name: "React", icon: "react/react-original.svg" },
  { name: "Tailwind", icon: "tailwindcss/tailwindcss-original.svg" },
  { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
  { name: "Vite", icon: "vitejs/vitejs-original.svg" },
  { name: "Git", icon: "git/git-original.svg" },
  { name: "GitHub", icon: "github/github-original.svg", invert: true },
  { name: "Figma", icon: "figma/figma-original.svg" },
  { name: "Vercel", icon: "vercel/vercel-original.svg", invert: true },
];

const TABS = ["Projects", "Certificates", "Tech Stack"];

export default function Portfolio() {
  const [tab, setTab] = useState("Projects");

  return (
    <section
      id="portfolio"
      className="w-full max-w-[1450px] mx-auto px-8 md:px-12 lg:px-20 pt-24 pb-24 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 45 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-8"
      >
        <h1 className="text-3xl md:text-5xl font-bold mb-3">Portfolio Showcase</h1>
        <p className="text-white/55 max-w-xl mx-auto text-sm md:text-base">
          Explore my journey through projects, certifications, and technical expertise.
        </p>
      </motion.div>

      <div className="flex justify-center mb-10">
        <div className="w-full max-w-3xl rounded-full border border-white/10 bg-white/5 p-2 flex gap-2 backdrop-blur-xl">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 rounded-full py-3 text-sm transition-all duration-300 cursor-pointer ${
                tab === t ? "bg-white/10 text-white" : "text-white/50 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.4 }}
        >
          {tab === "Projects" && (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 px-1">
              {PROJECTS.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group rounded-[24px] border border-white/10 bg-white/[0.04] backdrop-blur-xl overflow-hidden hover:border-white/25 transition-colors duration-300"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed mb-4">{p.desc}</p>
                    <div className="flex gap-2 flex-wrap mb-5">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[10px] text-white/60 border border-white/10 rounded-full px-2.5 py-1 bg-black/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <a
                        href={p.live}
                        target={p.live.startsWith("#") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-white/70 hover:text-white transition"
                      >
                        Live Demo <ExternalLink size={14} />
                      </a>
                      <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {tab === "Certificates" && (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 px-1">
              {CERTIFICATES.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group rounded-[24px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 hover:border-white/25 transition-colors duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                    <Award size={22} className="text-white/70" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{c.title}</h3>
                  <p className="text-sm text-white/45 mb-4">{c.org}</p>
                  <span className="font-mono text-[11px] text-white/35 tracking-[0.15em]">
                    {c.year}
                  </span>
                </motion.div>
              ))}
            </div>
          )}

          {tab === "Tech Stack" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 px-1">
              {STACK.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 25, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group rounded-[20px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6 flex flex-col items-center gap-3 hover:border-white/25 hover:bg-white/[0.07] transition-all duration-300"
                >
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${s.icon}`}
                    alt={s.name}
                    loading="lazy"
                    className={`w-12 h-12 group-hover:scale-110 transition-transform duration-300 ${
                      s.invert ? "invert" : ""
                    }`}
                  />
                  <span className="font-mono text-xs text-white/60">{s.name}</span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
