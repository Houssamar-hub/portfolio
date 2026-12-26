import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { GITHUB_URL } from "../data/projects";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("#home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    navItems.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-violet-500 via-cyan-400 to-pink-500"
        style={{ scaleX: progress }}
      />
      <motion.nav
        className="fixed top-4 inset-x-0 z-50 px-4"
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto glass rounded-full px-4 md:px-6 h-16 flex items-center justify-between shadow-[0_10px_40px_-15px_rgba(124,58,237,0.6)]">
          <a href="#home" className="flex items-center gap-2 font-display font-bold text-xl">
            <span className="w-9 h-9 rounded-xl grid place-items-center bg-gradient-to-br from-violet-600 to-cyan-500 text-white text-sm">
              HE
            </span>
            <span className="hidden sm:inline text-white">
              Houssam<span className="text-accent">.</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === item.href ? "text-white" : "text-slate-400 hover:text-white"
                }`}
              >
                {active === item.href && (
                  <motion.span
                    layoutId="navActive"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{item.label}</span>
              </a>
            ))}
          </div>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-primary !py-2 !px-5 text-sm"
          >
            <FaGithub className="w-4 h-4" />
            GitHub
          </a>

          <button className="md:hidden text-white p-2" onClick={() => setIsOpen((o) => !o)} aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <motion.div
          className="md:hidden max-w-6xl mx-auto mt-2 overflow-hidden glass rounded-3xl"
          initial={false}
          animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="p-3 grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 rounded-2xl bg-white/5 text-slate-200 hover:bg-white/10"
              >
                {item.label}
              </a>
            ))}
          </div>
        </motion.div>
      </motion.nav>
    </>
  );
};

export default Navigation;
