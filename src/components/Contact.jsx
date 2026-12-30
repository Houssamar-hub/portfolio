import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FaGithub } from "react-icons/fa";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { GITHUB_URL } from "../data/projects";
import { Label, Reveal } from "./Shared";
import InquiryForm from "./InquiryForm";
import "./Contact.css";

const email = "houssamelarsaoui@gmail.com";
const phone = "0614351030";
const links = ["Home", "About", "Projects", "Services", "Experience"];

function Glass({ children, className, reduced }) {
  function tilt(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const panel = event.currentTarget;
    const rect = panel.getBoundingClientRect();
    const horizontal = (event.clientX - rect.left) / rect.width - 0.5;
    const vertical = (event.clientY - rect.top) / rect.height - 0.5;
    panel.style.setProperty("--turn", `${horizontal * 3}deg`);
    panel.style.setProperty("--lean", `${vertical * -3}deg`);
  }
  return (
    <motion.div
      className={`contact-glass ${className}`}
      initial={reduced ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.2, 0.7, 0.3, 1] }}
      viewport={{ once: true, amount: 0.12 }}
    >
      <div
        className="contact-surface"
        onPointerMove={tilt}
        onPointerLeave={(event) => event.currentTarget.removeAttribute("style")}
      >
        {children}
      </div>
    </motion.div>
  );
}

function Envelope({ phase }) {
  return (
    <div className="contact-art" data-phase={phase} aria-hidden>
      <div className="mail-flight">
        <div className="mail-object">
          <div className="mail-flap" />
          <div className="mail-letter">
            <span>H.</span>
            <i />
            <i />
            <i />
          </div>
          <div className="mail-pocket" />
          <div className="mail-fold" />
          <div className="mail-seal">
            <ArrowUpRight strokeWidth={2.5} />
          </div>
        </div>
      </div>
      {phase === "sent" && (
        <div className="mail-confirm">
          <Check size={44} />
        </div>
      )}
    </div>
  );
}

function ContactInfo({ phase }) {
  const [notice, setNotice] = useState("");
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(""), 3000);
    return () => clearTimeout(timer);
  }, [notice]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setNotice("Copied!");
    } catch {
      setNotice("Select the email address to copy it manually.");
    }
  }
  return (
    <>
      <h3>
        Let's Talk<b>.</b>
      </h3>
      <p>
        Have a project in mind or an opportunity to discuss? I'd love to hear
        from you.
      </p>
      <Envelope phase={phase} />
      <div className="contact-list">
        <div>
          <Mail />
          <a href={`mailto:${email}`}>{email}</a>
          <button type="button" aria-label="Copy email" onClick={copy}>
            {notice === "Copied!" ? <Check /> : <Copy />}
          </button>
          <span role="status">{notice}</span>
        </div>
        <div>
          <MapPin />
          Morocco
        </div>
        <div>
          <Phone />
          <a href={`tel:${phone}`}>{phone}</a>
        </div>
        <div>
          <FaGithub />
          <a href={GITHUB_URL}>
            GitHub <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
      <div className="contact-available">
        <i />
        Available for opportunities
      </div>
    </>
  );
}

function Closing() {
  return (
    <div className="contact-closing">
      <div className="contact-sign" aria-hidden>
        HOUSSAM<span>.</span>
      </div>
      <div className="contact-links">
        <span>Full-Stack Developer.</span>
        <div role="navigation" aria-label="Footer">
          {links.map((name) => (
            <a key={name} href={`#${name.toLowerCase()}`}>
              {name}
            </a>
          ))}
        </div>
        <div className="contact-social">
          <a href={GITHUB_URL} aria-label="GitHub">
            <FaGithub />
          </a>
          <a href={`mailto:${email}`} aria-label="Email Houssam">
            <Mail />
          </a>
          <a href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </div>
      <div className="contact-credit">
        <span>© {new Date().getFullYear()} Houssam Elarsaoui</span>
        <span>Designed &amp; Developed by Houssam Elarsaoui</span>
      </div>
    </div>
  );
}

export default function Contact() {
  const [phase, setPhase] = useState("idle");
  const section = useRef(null);
  const reduced = useReducedMotion();
  const visible = useInView(section);
  function glow(event) {
    if (reduced || event.pointerType !== "mouse") return;
    const bounds = section.current.getBoundingClientRect();
    section.current.style.setProperty(
      "--glow-x",
      `${(100 * (event.clientX - bounds.left)) / bounds.width}%`,
    );
    section.current.style.setProperty(
      "--glow-y",
      `${event.clientY - bounds.top}px`,
    );
  }
  return (
    <footer
      id="contact"
      ref={section}
      data-visible={visible}
      onPointerMove={glow}
      onPointerLeave={() => section.current.removeAttribute("style")}
    >
      <div className="contact-lights" aria-hidden>
        {Array.from({ length: 14 }, (_, index) => (
          <i
            key={index}
            style={{
              left: `${(index * 37) % 100}%`,
              top: `${(index * 23) % 90}%`,
              animationDelay: `-${index * 1.7}s`,
            }}
          />
        ))}
      </div>
      <div className="wrap">
        <Reveal className="contact-heading">
          <Label>GET IN TOUCH</Label>
          <h2>
            Let's Build
            <br />
            Something <b>Amazing.</b>
          </h2>
          <p>Tell me what you’re working on and where you need a hand.</p>
        </Reveal>
        <div className="contact-panels">
          <Glass className="contact-info" reduced={reduced}>
            <ContactInfo phase={phase} />
          </Glass>
          <Glass className="contact-inquiry" reduced={reduced}>
            <InquiryForm {...{ email, phase, setPhase, reduced }} />
          </Glass>
        </div>
        <Closing />
      </div>
    </footer>
  );
}
