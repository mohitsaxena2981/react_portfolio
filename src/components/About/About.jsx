import { motion } from "framer-motion";
import { FiDownload, FiMail } from "react-icons/fi";
import SectionTitle from "../shared/SectionTitle";
import { personalInfo } from "../../data/portfolioData";
import styles from "./About.module.scss";

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function About() {
  return (
    <section className={styles.about} id="about">
      <div className="container">
        <SectionTitle subtitle="Get to know me" title="About Me" />

        <div className={styles.grid}>
          {/* Photo Column */}
          <motion.div
            className={styles.photoCol}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className={styles.photoWrapper}>
              <div className={styles.photoBorder}>
                <img
                  src="/mohit-pic.jpg"
                  alt="Mohit Saxena"
                  className={styles.photo}
                />
              </div>
              <div className={styles.photoDeco1} />
              <div className={styles.photoDeco2} />
              {/* Status Badge */}
              <div className={styles.statusBadge}>
                <span className={styles.statusDot} />
                {personalInfo.currentRole}
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            className={styles.textCol}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3 className={styles.subheading} variants={fadeUp}>
              Senior Software Engineer L1 @ Gemini Solutions
            </motion.h3>

            <motion.p className={styles.bio} variants={fadeUp}>
              {personalInfo.bio}
            </motion.p>
            <motion.p className={styles.bio} variants={fadeUp}>
              {personalInfo.bioExtended}
            </motion.p>

            {/* Info Grid */}
            <motion.div className={styles.infoGrid} variants={fadeUp}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>🏢 Current Company</span>
                <span className={styles.infoValue}>{personalInfo.company}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>🎖️ Current Role</span>
                <span className={styles.infoValue}>{personalInfo.currentRole.split(" @ ")[0]}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>🎓 Education</span>
                <span className={styles.infoValue}>{personalInfo.degree}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>📧 Email</span>
                <span className={styles.infoValue} style={{ wordBreak: "break-all" }}>{personalInfo.email}</span>
              </div>
            </motion.div>

            {/* Stats */}
            <motion.div className={styles.stats} variants={fadeUp}>
              {personalInfo.stats.map((stat) => (
                <div key={stat.label} className={styles.stat}>
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </div>
              ))}
            </motion.div>

            {/* CTAs */}
            <motion.div className={styles.ctas} variants={fadeUp}>
              <a
                href="/Mohit_Saxena_Resume.pdf"
                download
                className="btn-primary"
              >
                <FiDownload size={16} />
                Download Resume
              </a>
              <a
                href="#contact"
                className="btn-outline"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <FiMail size={16} />
                Get In Touch
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
