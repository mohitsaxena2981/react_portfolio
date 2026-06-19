import { motion } from "framer-motion";
import {
  SiHtml5, SiJavascript, SiReact, SiNextdotjs,
  SiTypescript, SiRedux, SiTailwindcss, SiBootstrap, SiFramer,
  SiGit, SiGithub, SiFigma, SiVite,
  SiNpm, SiPostman, SiPython,
} from "react-icons/si";
import SectionTitle from "../shared/SectionTitle";
import styles from "./Skills.module.scss";

// Each skill has the icon component directly embedded — avoids dynamic map issues
const frontendSkills = [
  { name: "HTML5", icon: <SiHtml5 size={30} />, color: "#e34f26" },
  { name: "CSS3", icon: null, color: "#1572b6", emoji: "🎨" },
  { name: "JavaScript", icon: <SiJavascript size={30} />, color: "#f7df1e" },
  { name: "React.js", icon: <SiReact size={30} />, color: "#61dafb" },
  { name: "Next.js", icon: <SiNextdotjs size={30} />, color: "#aaaaaa" },
  { name: "TypeScript", icon: <SiTypescript size={30} />, color: "#3178c6" },
  { name: "Redux", icon: <SiRedux size={30} />, color: "#764abc" },
  { name: "Tailwind CSS", icon: <SiTailwindcss size={30} />, color: "#38bdf8" },
  { name: "Bootstrap", icon: <SiBootstrap size={30} />, color: "#7952b3" },
];

const toolSkills = [
  { name: "Git", icon: <SiGit size={30} />, color: "#f05032" },
  { name: "GitHub", icon: <SiGithub size={30} />, color: "#aaaaaa" },
  { name: "VS Code", icon: null, color: "#007acc", emoji: "💙" },
  { name: "Figma", icon: <SiFigma size={30} />, color: "#f24e1e" },
  { name: "Vite", icon: <SiVite size={30} />, color: "#646cff" },
  { name: "npm", icon: <SiNpm size={30} />, color: "#cb3837" },
  { name: "Postman", icon: <SiPostman size={30} />, color: "#ff6c37" },
];

const languageSkills = [
  // { name: "Python", icon: <SiPython size={30} />, color: "#3776ab" },
  // { name: "Java", icon: null, color: "#007396", emoji: "☕" },
  // { name: "C++", icon: null, color: "#00599c", emoji: "⚙️" },
  { name: "JavaScript", icon: <SiJavascript size={30} />, color: "#f7df1e" },
];

function SkillCard({ skill, index }) {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, scale: 1.05 }}
    >
      {/* Colored glow border on hover */}
      <div className={styles.cardGlow} style={{ "--skill-color": skill.color }} />

      {skill.icon ? (
        <span className={styles.icon} style={{ color: skill.color }}>
          {skill.icon}
        </span>
      ) : (
        <span className={styles.emojiIcon}>{skill.emoji}</span>
      )}
      <span className={styles.name}>{skill.name}</span>
    </motion.div>
  );
}

function SkillGroup({ title, items }) {
  return (
    <div className={styles.group}>
      <motion.h3
        className={styles.groupTitle}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h3>
      <div className={styles.grid}>
        {items.map((skill, i) => (
          <SkillCard key={skill.name} skill={skill} index={i} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section className={styles.skills} id="skills">
      <div className="container">
        <SectionTitle subtitle="What I work with" title="Skills & Technologies" />
        <div className={styles.sections}>
          <SkillGroup title="⚡ Frontend" items={frontendSkills} />
          <SkillGroup title="🛠️ Tools & Platforms" items={toolSkills} />
          <SkillGroup title="💻 Languages" items={languageSkills} />
        </div>
      </div>
    </section>
  );
}
