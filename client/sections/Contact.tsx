import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Github, Linkedin, Twitter, Mail, Send } from "lucide-react";
import axios from "axios";
import { toast } from "@/hooks/use-toast";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the form data to a server
    setSubmitted(true);

    try {
      await axios({
        method: "POST",
        url: "https://formspree.io/f/mnnrkozr",
        data: {
          ...formData
        },
      });

      setFormData({ name: "", email: "", message: "" });
      toast({
        title: "✔️ Success ",
        description: "Email envoyée avec success.",
      });
    } catch {
      toast({
        title: "❌ Error",
        description: "Error sending email, please retry later.",
      });
    } finally {
      setSubmitted(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const socialLinks = [
    {
      icon: Github,
      label: "GitHub",
      url: "https://github.com/Padevend",
      color: "hover:text-slate-900",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      url: "https://cm.linkedin.com/in/mbah-nadam-pavel-developpeur-web",
      color: "hover:text-blue-700",
    },
    {
      icon: Mail,
      label: "Email",
      url: "mailto:mbpavel21@gmail.com",
      color: "hover:text-red-600",
    },
  ];

  return (
    <AnimatedSection id="contact" className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2
            variants={itemVariants as any}
            className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 text-center"
          >
            Get In Touch
          </motion.h2>

          <motion.p
            variants={itemVariants as any}
            className="text-xl text-slate-600 text-center mb-16 max-w-2xl mx-auto"
          >
            I'm always interested in hearing about new projects and
            opportunities. Feel free to reach out!
          </motion.p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div variants={itemVariants as any}>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-semibold text-slate-900 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 transition-all duration-200"
                    placeholder="Pavel"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-900 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 transition-all duration-200"
                    placeholder="you@example.com"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-slate-900 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 transition-all duration-200 resize-none"
                    placeholder="Tell me about your project..."
                    required
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors duration-200"
                >
                  {submitted ? "Message Sent!" : "Send Message"}
                  {!submitted && <Send className="h-4 w-4" />}
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              variants={containerVariants}
              className="flex flex-col justify-between"
            >
              <div className="space-y-8">
                <motion.div variants={itemVariants as any}>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">
                    Let's Connect
                  </h3>
                  <p className="text-slate-600 text-lg leading-relaxed">
                    Whether you have a project in mind, a collaboration
                    opportunity, or just want to chat about tech, I'd love to
                    hear from you.
                  </p>
                </motion.div>

                <motion.div variants={itemVariants as any}>
                  <p className="text-slate-600 font-semibold mb-3">
                    Quick Links:
                  </p>
                  <ul className="space-y-2 text-slate-600">
                    <li>
                      <a
                        href="mailto:mbpavel21@gmail.com"
                        className="hover:text-blue-600 transition-colors duration-200 flex items-center gap-2"
                      >
                        <Mail className="h-5 w-5" />
                        mbpavel21@gmail.com
                      </a>
                    </li>
                    <li>
                      <a
                        href="tel:+237123456789"
                        className="hover:text-blue-600 transition-colors duration-200"
                      >
                        +237 659 155 723
                      </a>
                    </li>
                    <li>
                      <p>Cameroon, Central Africa</p>
                    </li>
                  </ul>
                </motion.div>
              </div>

              <motion.div variants={itemVariants as any}>
                <p className="text-slate-600 font-semibold mb-4">Follow Me:</p>
                <div className="flex gap-4">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <motion.a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.2, y: -5 }}
                        whileTap={{ scale: 0.9 }}
                        className={`p-3 bg-slate-100 text-slate-700 rounded-lg transition-colors duration-200 ${link.color}`}
                        aria-label={link.label}
                      >
                        <Icon className="h-6 w-6" />
                      </motion.a>
                    );
                  })}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};
