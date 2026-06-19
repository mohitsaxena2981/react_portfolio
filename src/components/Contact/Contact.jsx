import { useState } from "react";
import { motion } from "framer-motion";
import { FiUser, FiMail, FiMapPin, FiSend, FiGithub, FiLinkedin } from "react-icons/fi";
import { SiLeetcode, SiHackerrank } from "react-icons/si";
import SectionTitle from "../shared/SectionTitle";
import { personalInfo, socialLinks } from "../../data/portfolioData";
import styles from "./Contact.module.scss";

const contactInfo = [
  { icon: FiUser, label: "Name", value: personalInfo.name },
  { icon: FiMapPin, label: "Location", value: personalInfo.location },
  { icon: FiMail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
];

const socialList = [
  { icon: FiGithub, href: socialLinks.github, label: "GitHub" },
  { icon: FiLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
  { icon: SiLeetcode, href: socialLinks.leetcode, label: "LeetCode" },
  { icon: SiHackerrank, href: socialLinks.hackerrank, label: "HackerRank" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Open mailto with form data
    const mailBody = `Name: ${form.name}%0AEmail: ${form.email}%0A%0A${form.message}`;
    window.open(
      `mailto:${personalInfo.email}?subject=${encodeURIComponent(form.subject)}&body=${mailBody}`
    );
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section className={styles.contact} id="contact">
      <div className="container">
        <SectionTitle subtitle="Let's connect" title="Get In Touch" />

        <div className={styles.grid}>
          {/* Left — Info */}
          <motion.div
            className={styles.infoCol}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className={styles.infoHeading}>Let's work together</h3>
            <p className={styles.infoText}>
              I'm currently open to frontend developer roles and freelance opportunities.
              Whether you have a project in mind, want to collaborate, or just want to say hi — my inbox is always open!
            </p>

            <div className={styles.contactItems}>
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className={styles.contactItem}>
                  <div className={styles.itemIcon}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className={styles.itemLabel}>{label}</p>
                    {href ? (
                      <a href={href} className={styles.itemValue}>{value}</a>
                    ) : (
                      <p className={styles.itemValue}>{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Icons */}
            <div className={styles.socials}>
              {socialList.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={styles.socialIcon}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            className={styles.formCol}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="name" className={styles.label}>Your Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    className={styles.input}
                    required
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="email" className={styles.label}>Email Address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={styles.input}
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="subject" className={styles.label}>Subject</label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Project Inquiry / Job Opportunity"
                  value={form.subject}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="message" className={styles.label}>Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  className={`${styles.input} ${styles.textarea}`}
                  required
                />
              </div>

              <motion.button
                type="submit"
                className={styles.submitBtn}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={submitted}
              >
                {submitted ? (
                  "✅ Message Opened in Mail!"
                ) : (
                  <>
                    <FiSend size={16} />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
