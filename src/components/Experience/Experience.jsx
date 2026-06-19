import { motion } from "framer-motion";
import { FiBriefcase, FiBook } from "react-icons/fi";
import SectionTitle from "../shared/SectionTitle";
import { experience } from "../../data/portfolioData";
import styles from "./Experience.module.scss";

// Split experience into work and education groups
const workItems = experience.filter((e) => e.type === "work" || e.type === "internship");
const educationItems = experience.filter((e) => e.type === "education");

function TimelineItem({ item, index, side }) {
  return (
    <motion.div
      className={`${styles.item} ${side === "left" ? styles.left : styles.right}`}
      initial={{ opacity: 0, x: side === "left" ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Timeline Dot */}
      <div className={styles.dot}>
        <span className={styles.dotIcon}>{item.icon}</span>
      </div>

      {/* Card */}
      <motion.div
        className={styles.card}
        whileHover={{ scale: 1.02, boxShadow: "var(--shadow-hover)" }}
      >
        <div className={styles.cardHeader}>
          <span className={`${styles.badge} ${styles[item.type]}`}>
            {item.type === "work" ? "Full-time" : item.type === "internship" ? "Internship" : "Education"}
          </span>
          <span className={styles.period}>{item.period}</span>
        </div>
        <h3 className={styles.title}>{item.title}</h3>
        <p className={styles.org}>{item.organization}</p>
        {item.location && (
          <p className={styles.location}>📍 {item.location}</p>
        )}
        <p className={styles.description}>{item.description}</p>
        <div className={styles.highlights}>
          {item.highlights.map((h) => (
            <span key={h} className="tag">{h}</span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section className={styles.experience} id="experience">
      <div className="container">
        <SectionTitle subtitle="My journey" title="Experience & Education" />

        {/* Work Experience Timeline */}
        <div className={styles.groupHeader}>
          <FiBriefcase size={18} />
          <span>Work Experience — Gemini Solutions Pvt Ltd · 3 yrs 3 mos</span>
        </div>
        <div className={styles.timeline}>
          {workItems.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={index}
              side={index % 2 === 0 ? "left" : "right"}
            />
          ))}
          <div className={styles.line} />
        </div>

        {/* Education Timeline */}
        <div className={styles.groupHeader} style={{ marginTop: 64 }}>
          <FiBook size={18} />
          <span>Education</span>
        </div>
        <div className={styles.timeline}>
          {educationItems.map((item, index) => (
            <TimelineItem
              key={item.id}
              item={item}
              index={index}
              side={index % 2 === 0 ? "left" : "right"}
            />
          ))}
          <div className={styles.line} />
        </div>
      </div>
    </section>
  );
}
