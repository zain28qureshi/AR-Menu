import styles from "./hero.module.css";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={styles.eyebrow}>Fine Dining · Est. 2024</span>
        <h1 className={styles.title}>Via Ganatelle</h1>
        <p className={styles.subtitle}>
          Contemporary European cuisine, crafted with seasonal ingredients
          and quiet precision.
        </p>
        <Link to="/reservation">
          <button className={styles.cta}>Reserve a Table</button>
        </Link>
      </div>
      <div className={styles.scrollHint}>
        <span></span>
        Scroll
      </div>
    </div>
  );
};

export default Hero;