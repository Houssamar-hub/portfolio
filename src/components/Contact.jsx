import { motion } from "framer-motion";
import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);

      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus(null), 3000);
    }, 1000);
  };

  const socialLinks = [
    {
      icon: FaGithub,
      label: "GitHub",
      url: "https://github.com/Houssamar-hub",
      color: "hover:text-white",
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      url: "#",
      color: "hover:text-accent2",
    },
    {
      icon: Mail,
      label: "Email",
      url: "mailto:houssamelarsaoui@gmail.com",
      color: "hover:text-accent",
    },
    {
      icon: Phone,
      label: "Phone",
      url: "tel:0614351030",
      color: "hover:text-accent2",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center">
          <span className="eyebrow">05 — Contact</span>
        </div>
        <motion.h2
          className="section-title mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Get In <span>Touch</span>
        </motion.h2>

        <motion.div
          className="grid md:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <p className="text-lg text-gray-300 leading-relaxed mb-8">
                I'm always interested in hearing about new projects and
                opportunities. Feel free to reach out if you'd like to
                collaborate or just have a chat!
              </p>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xl font-bold text-accent mb-6">
                Connect With Me
              </h3>
              <div className="flex gap-6">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-2xl glass grid place-items-center text-slate-300 transition-colors duration-300 ${link.color}`}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    title={link.label}
                  >
                    <link.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-bold text-accent mb-4">
                Quick Info
              </h3>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 mt-0.5 text-accent" />
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a
                      href="mailto:houssamelarsaoui@gmail.com"
                      className="text-accent hover:text-accent2 transition"
                    >
                      houssamelarsaoui@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 mt-0.5 text-accent" />
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white">Morocco</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-5 h-5 mt-0.5 text-accent" />
                  <div>
                    <p className="text-gray-400 text-sm">Availability</p>
                    <p className="text-white">Open for opportunities</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Input */}
              <div>
                <label className="block text-accent text-sm font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full glass rounded-2xl px-4 py-3 bg-surface/50 border border-accent/30 text-white focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition"
                  placeholder="Your name"
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-accent text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full glass rounded-2xl px-4 py-3 bg-surface/50 border border-accent/30 text-white focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Subject Input */}
              <div>
                <label className="block text-accent text-sm font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full glass rounded-2xl px-4 py-3 bg-surface/50 border border-accent/30 text-white focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition"
                  placeholder="Project inquiry"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label className="block text-accent text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full glass rounded-2xl px-4 py-3 bg-surface/50 border border-accent/30 text-white focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition resize-none"
                  placeholder="Your message here..."
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send className="w-4 h-4" />
                {isSubmitting ? "Sending..." : "Send Message"}
              </motion.button>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-green-500/20 border border-green-500/50 text-green-400 px-4 py-3 rounded-lg text-center"
                >
                  <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Message sent successfully!</span>
                </motion.div>
              )}
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
