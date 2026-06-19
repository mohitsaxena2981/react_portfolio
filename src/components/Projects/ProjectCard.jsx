import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import styles from "./Projects.module.scss";

export default function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className={styles.card}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ y: -8 }}
    >
      {/* Gradient border on hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className={styles.cardGlow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
        )}
      </AnimatePresence>

      {/* Top row */}
      <div className={styles.top}>
        <div className={styles.projectIcon}>{project.icon}</div>
        {project.featured && (
          <span className={styles.featuredBadge}>Featured</span>
        )}
        <div className={styles.links}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={styles.iconLink}
            >
              <FiGithub size={18} />
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live Demo"
              className={styles.iconLink}
            >
              <FiExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <h3 className={styles.title}>{project.title}</h3>
      <p className={styles.description}>{project.description}</p>

      {/* Tech Stack Tags */}
      <div className={styles.techTags}>
        {project.techStack.map((tech) => (
          <span key={tech} className="tag">{tech}</span>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className={styles.bottom}>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.liveBtn}
        >
          View Live <FiExternalLink size={13} />
        </a>
      </div>
    </motion.article>
  );
}
