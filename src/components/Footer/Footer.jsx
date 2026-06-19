import { FiGithub, FiLinkedin, FiHeart } from "react-icons/fi";
import { SiLeetcode, SiCodechef, SiCodeforces, SiHackerrank } from "react-icons/si";
import { socialLinks } from "../../data/portfolioData";
import styles from "./Footer.module.scss";

const codingProfiles = [
  { icon: SiLeetcode, href: socialLinks.leetcode, label: "LeetCode" },
  { icon: SiCodechef, href: socialLinks.codechef, label: "CodeChef" },
  { icon: SiCodeforces, href: socialLinks.codeforces, label: "CodeForces" },
  { icon: SiHackerrank, href: socialLinks.hackerrank, label: "HackerRank" },
];

const socialProfiles = [
  { icon: FiGithub, href: socialLinks.github, label: "GitHub" },
  { icon: FiLinkedin, href: socialLinks.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <a
          href="#home"
          className={styles.logo}
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
        >
          Mohit<span className="gradient-text">.</span>
        </a>

        {/* Coding Profiles */}
        <div className={styles.profiles}>
          <span className={styles.profilesLabel}>Coding Profiles:</span>
          {codingProfiles.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileLink}
              aria-label={label}
            >
              <Icon size={16} />
              <span>{label}</span>
            </a>
          ))}
        </div>

        {/* Social Icons */}
        <div className={styles.socials}>
          {socialProfiles.map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={styles.socialIcon}
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>

      <div className={styles.bottom}>
        <p>
          Made with <FiHeart className={styles.heart} size={12} /> by{" "}
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer">
            Mohit Saxena
          </a>{" "}
          &copy; {year} — All rights reserved.
        </p>
      </div>
    </footer>
  );
}
