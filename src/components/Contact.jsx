import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  MessageSquare,
  Send,
  Upload,
  ArrowUpRight,
  Github,
  Linkedin,
  Instagram,
  Youtube,
  Music2,
} from "lucide-react";

const SOCIALS = [
  {
    name: "LinkedIn",
    handle: "@linkedin",
    icon: Linkedin,
    href: "https://www.linkedin.com",
    big: true,
  },
  { name: "Instagram", handle: "@instagram", icon: Instagram, href: "https://www.instagram.com" },
  { name: "Youtube", handle: "@youtube", icon: Youtube, href: "https://www.youtube.com" },
  { name: "Github", handle: "@wuxnite66-maker", icon: Github, href: "https://github.com/wuxnite66-maker" },
  { name: "TikTok", handle: "@tiktok", icon: Music2, href: "https://www.tiktok.com" },
];

function SocialLink({ s, big }) {
  const Icon = s.icon;
  return (
    <motion.a
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      href={s.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-black/20 ${
        big ? "p-4 mb-3" : "p-3"
      } flex items-center justify-between`}
    >
      <div className="absolute inset-0 bg-white/[0.04] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
      <div className="relative z-10 flex items-center gap-3">
        <Icon size={big ? 20 : 17} />
        <div>
          <p className={`${big ? "text-sm font-medium" : "text-sm"}`}>{s.name}</p>
          <p className={`${big ? "text-xs" : "text-[11px]"} text-white/35`}>{s.handle}</p>
        </div>
      </div>
      <div className="relative z-10 opacity-0 group-hover:opacity-100 transition">
        <div className={`${big ? "w-7 h-7 rounded-lg" : "w-6 h-6 rounded-md"} bg-white/10 flex items-center justify-center`}>
          <ArrowUpRight size={big ? 14 : 12} />
        </div>
      </div>
    </motion.a>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const [comments, setComments] = useState([]);
  const [cName, setCName] = useState("");
  const [cText, setCText] = useState("");
  const [cImage, setCImage] = useState(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("portfolio-comments") || "[]");
      setComments(saved);
    } catch {
      setComments([]);
    }
  }, []);

  const submitContact = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Kontakt von ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nVon: ${form.name} (${form.email})`);
    window.location.href = `mailto:wuxnite66@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const postComment = () => {
    if (!cName.trim() || !cText.trim()) return;
    const next = [
      {
        id: Date.now(),
        name: cName.trim(),
        text: cText.trim(),
        image: cImage,
        date: new Date().toLocaleDateString("de-DE", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
      },
      ...comments,
    ];
    setComments(next);
    try {
      localStorage.setItem("portfolio-comments", JSON.stringify(next));
    } catch {
      /* image too large for localStorage — keep in memory only */
    }
    setCName("");
    setCText("");
    setCImage(null);
  };

  const onImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setCImage(reader.result);
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="contact"
      className="w-full max-w-[1500px] mx-auto px-5 sm:px-6 md:px-10 lg:px-20 pt-20 sm:pt-24 lg:pt-28 pb-24 sm:pb-28 lg:pb-36 text-white"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 sm:mb-14 lg:mb-16"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4">
          Contact Me
        </h1>
        <p className="text-white/60 text-sm sm:text-base max-w-xl sm:max-w-2xl mx-auto leading-relaxed">
          Have something in mind? Send a message and let&apos;s connect.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6 sm:gap-8 md:gap-10 lg:gap-12">
        {/* Contact card */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="rounded-[28px] border border-white/10 bg-white/[0.04] backdrop-blur-xl p-5 md:p-8 flex flex-col h-full"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Kontaktiere mich</h2>
            <p className="text-sm text-white/50 mb-7">
              Feel free to reach out if you want to collaborate, discuss ideas, or simply say hello.
            </p>
          </div>

          <form onSubmit={submitContact} className="space-y-4">
            <div className="relative">
              <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                required
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-2xl border border-white/15 bg-black/20 pl-12 pr-4 py-4 outline-none transition duration-200 focus:border-white focus:ring-1 focus:ring-white/40"
              />
            </div>
            <div className="relative">
              <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
              <input
                required
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-2xl border border-white/15 bg-black/20 pl-12 pr-4 py-4 outline-none transition duration-200 focus:border-white focus:ring-1 focus:ring-white/40"
              />
            </div>
            <div className="relative">
              <MessageSquare size={20} className="absolute left-4 top-5 text-white/40" />
              <textarea
                required
                rows={5}
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-2xl border border-white/15 bg-black/20 pl-12 pr-4 py-4 outline-none resize-none transition duration-200 focus:border-white focus:ring-1 focus:ring-white/40"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-2xl py-4 bg-white/10 border border-white/10 flex items-center justify-center gap-2 hover:bg-white/15 transition cursor-pointer"
            >
              <Send size={16} />
              {sent ? "Danke! E-Mail-Programm geöffnet" : "Send Message"}
            </button>
          </form>

          <div className="border-t border-white/10 pt-5 mt-6">
            <p className="text-sm text-white/55 mb-4">Connect With Me</p>
            <SocialLink s={SOCIALS[0]} big />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIALS.slice(1).map((s) => (
                <SocialLink key={s.name} s={s} />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Comments card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="rounded-[28px] md:rounded-[34px] border border-white/10 bg-white/5 backdrop-blur-xl p-5 md:p-8 h-full"
        >
          <div className="mb-5 md:mb-6">
            <h3 className="text-xl md:text-2xl font-semibold mb-1">Comments</h3>
            <p className="text-xs md:text-sm text-white/40">Leave your thoughts here</p>
          </div>

          <div className="space-y-3 md:space-y-4 mb-5 md:mb-6">
            <input
              placeholder="Your Name"
              value={cName}
              onChange={(e) => setCName(e.target.value)}
              className="w-full rounded-2xl border border-white/15 bg-black/20 px-4 py-3 md:py-4 outline-none focus:border-white"
            />
            <textarea
              rows={4}
              placeholder="Your Comment"
              value={cText}
              onChange={(e) => setCText(e.target.value)}
              className="w-full rounded-2xl border border-white/15 bg-black/20 px-4 py-3 md:py-4 outline-none resize-none focus:border-white"
            />
            <label className="rounded-2xl border border-dashed border-white/15 bg-black/20 p-3 md:p-4 flex items-center gap-3 cursor-pointer hover:border-white/30 transition">
              <Upload size={16} />
              <span className="text-xs md:text-sm text-white/65">
                {cImage ? "Bild ausgewählt ✓" : "Upload Image"}
              </span>
              <input hidden type="file" accept="image/*" onChange={onImage} />
            </label>
            {cImage && (
              <img
                src={cImage}
                alt="Preview"
                className="h-20 rounded-xl border border-white/10 object-cover"
              />
            )}
            <button
              onClick={postComment}
              className="w-full rounded-2xl py-3 md:py-4 bg-white/10 border border-white/10 transition-all hover:bg-white/15 cursor-pointer"
            >
              Post Comment
            </button>
          </div>

          <div className="rounded-[24px] md:rounded-[28px] border border-white/10 bg-black/20 p-3 h-[320px] md:h-[420px] overflow-y-auto custom-scroll">
            <div className="space-y-3">
              {comments.length === 0 && (
                <p className="text-sm text-white/30 text-center py-10">
                  Noch keine Kommentare — sei der Erste!
                </p>
              )}
              {comments.map((c) => (
                <div
                  key={c.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-semibold uppercase">
                        {c.name.charAt(0)}
                      </div>
                      <p className="text-sm font-medium">{c.name}</p>
                    </div>
                    <span className="text-[11px] text-white/30 font-mono">{c.date}</span>
                  </div>
                  <p className="text-sm text-white/60 leading-relaxed">{c.text}</p>
                  {c.image && (
                    <img
                      src={c.image}
                      alt=""
                      className="mt-3 max-h-40 rounded-xl border border-white/10 object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="mt-20 text-center text-xs text-white/35">
        © 2026 Wuxnite — All rights reserved.
      </div>
    </section>
  );
}
