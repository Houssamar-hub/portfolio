import { motion } from "framer-motion";
import { useState } from "react";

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
      icon: "🐙",
      label: "GitHub",
      url: "https://github.com/l9iirch-hub",
      color: "hover:text-white",
    },
    {
      icon: "💼",
      label: "LinkedIn",
      url: "#",
      color: "hover:text-blue-light",
    },
    {
      icon: "✉️",
      label: "Email",
      url: "mailto:houssamelarsaoui@gmail.com",
      color: "hover:text-blue-neon",
    },
    {
      icon: "📞",
      label: "Phone",
      url: "tel:0614351030",
      color: "hover:text-blue-light",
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
        <motion.h2
          className="section-title"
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
              <h3 className="text-xl font-bold text-blue-neon mb-6">
                Connect With Me
              </h3>
              <div className="flex gap-6">
                {socialLinks.map((link, index) => (
                  <motion.a
                    key={index}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-4xl transition-all duration-300 ${link.color}`}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                    title={link.label}
                  >
                    {link.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="glass rounded-lg p-6">
              <h3 className="text-lg font-bold text-blue-neon mb-4">
                Quick Info
              </h3>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📧</span>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <a
                      href="mailto:houssamelarsaoui@gmail.com"
                      className="text-blue-neon hover:text-blue-light transition"
                    >
                      houssamelarsaoui@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <p className="text-gray-400 text-sm">Location</p>
                    <p className="text-white">Morocco</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-2xl">💬</span>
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
                <label className="block text-blue-neon text-sm font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full glass rounded-lg px-4 py-3 bg-dark-secondary/50 border border-blue-neon/30 text-white focus:outline-none focus:border-blue-neon focus:ring-2 focus:ring-blue-neon/20 transition"
                  placeholder="Your name"
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-blue-neon text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full glass rounded-lg px-4 py-3 bg-dark-secondary/50 border border-blue-neon/30 text-white focus:outline-none focus:border-blue-neon focus:ring-2 focus:ring-blue-neon/20 transition"
                  placeholder="your.email@example.com"
                />
              </div>

              {/* Subject Input */}
              <div>
                <label className="block text-blue-neon text-sm font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full glass rounded-lg px-4 py-3 bg-dark-secondary/50 border border-blue-neon/30 text-white focus:outline-none focus:border-blue-neon focus:ring-2 focus:ring-blue-neon/20 transition"
                  placeholder="Project inquiry"
                />
              </div>

              {/* Message Textarea */}
              <div>
                <label className="block text-blue-neon text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full glass rounded-lg px-4 py-3 bg-dark-secondary/50 border border-blue-neon/30 text-white focus:outline-none focus:border-blue-neon focus:ring-2 focus:ring-blue-neon/20 transition resize-none"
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
                  ✓ Message sent successfully!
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
