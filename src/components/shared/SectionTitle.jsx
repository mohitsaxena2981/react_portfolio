import { motion } from "framer-motion";
import styles from "./SectionTitle.module.scss";

export default function SectionTitle({ subtitle, title, align = "center" }) {
  return (
    <motion.div
      className={styles.wrapper}
      style={{ textAlign: align }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.divider} style={{ margin: align === "center" ? "0 auto" : "0" }} />
    </motion.div>
  );
}
