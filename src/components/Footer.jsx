import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="glass border-t border-accent/20 py-12"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Column */}
          <div>
            <h3 className="text-lg font-bold gradient-text mb-4">
              Houssam Elarsaoui
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full-stack developer passionate about creating innovative web
              experiences with modern technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-accent mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["Home", "About", "Projects", "Contact"].map((link, idx) => (
                <li key={idx}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-accent transition-colors text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-lg font-bold text-accent mb-4">Follow Me</h4>
            <div className="flex gap-4">
              {[
                { icon: FaGithub, url: "https://github.com/Houssamar-hub" },
                { icon: FaLinkedin, url: "#" },
                { icon: Phone, url: "tel:0614351030" },
                { icon: Mail, url: "mailto:houssamelarsaoui@gmail.com" },
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl glass grid place-items-center text-slate-300 hover:text-white transition-colors"
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent my-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <p className="text-gray-400 text-sm">
            © {currentYear} Houssam Elarsaoui. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm">
            Built with <span className="text-accent">React</span> •{" "}
            <span className="text-accent">Three.js</span> •{" "}
            <span className="text-accent">Tailwind CSS</span>
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
