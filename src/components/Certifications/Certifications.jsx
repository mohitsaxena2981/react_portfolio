import { motion } from "framer-motion";
import { FiExternalLink, FiCheckCircle } from "react-icons/fi";
import SectionTitle from "../shared/SectionTitle";
import { certifications } from "../../data/portfolioData";
import styles from "./Certifications.module.scss";

// Render the correct issuer icon based on cert data
function IssuerIcon({ cert }) {
  if (cert.iconType === "ibm") {
    return (
      <div
        className={styles.iconWrapper}
        style={{ borderColor: cert.color, background: "#000" }}
      >
        {/* IBM wordmark as styled text — no icon needed */}
        <span className={styles.ibmText} style={{ color: cert.color }}>IBM</span>
      </div>
    );
  }
  return (
    <div className={styles.iconWrapper} style={{ borderColor: cert.color }}>
      <img src={cert.icon} alt={cert.issuer} className={styles.issuerIcon} />
    </div>
  );
}

export default function Certifications() {
  return (
    <section className={styles.certifications} id="certifications">
      <div className="container">
        <SectionTitle subtitle="My credentials" title="Certifications" />

        <div className={styles.grid}>
          {certifications.map((cert, index) => (
            <motion.a
              key={cert.id}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, boxShadow: "var(--shadow-hover)" }}
            >
              <IssuerIcon cert={cert} />

              <div className={styles.content}>
                <div className={styles.verified}>
                  <FiCheckCircle size={14} color={cert.color} />
                  <span style={{ color: cert.color }}>Verified</span>
                </div>
                <h3 className={styles.title}>{cert.title}</h3>
                <p className={styles.issuer}>{cert.issuer}</p>
                {cert.issuedDate && (
                  <p className={styles.date}>Issued {cert.issuedDate}</p>
                )}
              </div>

              <div className={styles.viewLink}>
                View Certificate <FiExternalLink size={13} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
