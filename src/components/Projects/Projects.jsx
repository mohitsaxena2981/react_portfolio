import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../shared/SectionTitle";
import ProjectCard from "./ProjectCard";
import { projects } from "../../data/portfolioData";
import styles from "./Projects.module.scss";

const FILTERS = ["All", "React", "JavaScript", "HTML/CSS"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section className={styles.projects} id="projects">
      <div className="container">
        <SectionTitle subtitle="What I've built" title="My Projects" />

        {/* Filter Tabs */}
        <div className={styles.filters}>
          {FILTERS.map((filter) => (
            <button
              key={filter}
              className={`${styles.filterBtn} ${activeFilter === filter ? styles.filterActive : ""}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
              {activeFilter === filter && (
                <motion.div className={styles.filterIndicator} layoutId="filterIndicator" />
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className={styles.grid}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
