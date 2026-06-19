import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiDownload, FiArrowDown } from "react-icons/fi";
import { SiLeetcode, SiHackerrank, SiCodechef } from "react-icons/si";
import { useTypingEffect } from "../../hooks/useTypingEffect";
import { personalInfo, socialLinks } from "../../data/portfolioData";
import styles from "./Hero.module.scss";

const socialIcons = [
  { icon: FiGithub, href: socialLinks.github, label: "GitHub" },
  { icon: FiLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
  { icon: SiLeetcode, href: socialLinks.leetcode, label: "LeetCode" },
  { icon: SiHackerrank, href: socialLinks.hackerrank, label: "HackerRank" },
  { icon: SiCodechef, href: socialLinks.codechef, label: "CodeChef" },
];

const techBadges = ["React.js", "Next.js", "JavaScript", "TypeScript", "CSS3", "Framer Motion"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const typedText = useTypingEffect(personalInfo.roles, 80, 45, 2200);

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={styles.hero} id="home">
      {/* Gradient Blobs Background */}
      <div className={styles.blob1} />
      <div className={styles.blob2} />
      <div className={styles.blob3} />

      {/* Grid Pattern */}
      <div className={styles.grid} />

      <div className={`container ${styles.content}`}>
        <motion.div
          className={styles.textBlock}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Greeting */}
          <motion.div className={styles.greeting} variants={itemVariants}>
            <span className={styles.wave}>👋</span>
            <span>Hi there, I'm</span>
          </motion.div>

          {/* Name */}
          <motion.h1 className={styles.name} variants={itemVariants}>
            Mohit <span className="gradient-text">Saxena</span>
          </motion.h1>

          {/* Typewriter */}
          <motion.div className={styles.roleWrapper} variants={itemVariants}>
            <span className={styles.roleLabel}>I'm a </span>
            <span className={styles.typedText}>{typedText}</span>
            <span className={styles.cursor} />
          </motion.div>

          {/* Tagline */}
          <motion.p className={styles.tagline} variants={itemVariants}>
            {personalInfo.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div className={styles.ctas} variants={itemVariants}>
            <button className="btn-primary" onClick={scrollToProjects}>
              View My Work
              <FiArrowDown size={16} />
            </button>
            <a
              href="/Mohit_Saxena_Resume.pdf"
              download
              className="btn-outline"
            >
              <FiDownload size={16} />
              Download Resume
            </a>
          </motion.div>

          {/* Social Icons */}
          <motion.div className={styles.socials} variants={itemVariants}>
            {socialIcons.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={styles.socialIcon}
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side — Profile Visual */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.imageRing}>
            <div className={styles.imageInner}>
              <img
                src="/mohit-pic.jpg"
                alt="Mohit Saxena — Frontend Developer"
                className={styles.photo}
              />
            </div>
          </div>

          {/* Floating Tech Badges */}
          <div className={styles.badges}>
            {techBadges.map((badge, i) => (
              <motion.div
                key={badge}
                className={styles.badge}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8 + i * 0.1, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1, y: -2 }}
              >
                {badge}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className={styles.scrollDot}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
