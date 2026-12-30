import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function Reveal({ children, delay = 0, className }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px 60px" }}
      transition={{ duration: 0.55, delay }}
    >
      {children}
    </motion.div>
  );
}
export function Label({ children }) {
  return (
    <div className="label">
      <span aria-hidden>✦</span>
      {children}
    </div>
  );
}
export function CTA({ href, children, icon: Icon = ArrowUpRight }) {
  function attract(event) {
    if (event.pointerType !== "mouse") return;
    const button = event.currentTarget,
      rect = button.getBoundingClientRect();
    button.style.translate = `${(event.clientX - rect.left - rect.width / 2) * 0.09}px ${(event.clientY - rect.top - rect.height / 2) * 0.14}px`;
  }
  return (
    <a
      href={href}
      className="cta"
      onPointerMove={attract}
      onPointerLeave={(event) => (event.currentTarget.style.translate = "")}
    >
      {children}
      <Icon aria-hidden />
    </a>
  );
}
export function Ribbon({ items, logos = false }) {
  return (
    <div className={logos ? "ribbon logos" : "ribbon"}>
      <div className="track">
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={!!copy}>
            {items.map(({ name, icon: Icon }) => (
              <span key={name}>
                {Icon && <Icon aria-hidden />}
                {name}
                {!logos && <i aria-hidden>✦</i>}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
