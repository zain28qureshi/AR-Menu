import styles from "./footer.module.css";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <p className={styles.name}>Via Ganatelle</p>
          <p className={styles.tagline}>
            Contemporary European cuisine, crafted with seasonal
            ingredients and quiet precision.
          </p>
        </div>

        <div className={styles.column}>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/reservation">Reservation</Link></li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4>Visit</h4>
          <ul className={styles.plainList}>
            <li>12 Rue de la Paix, Paris</li>
            <li>+33 1 42 60 30 30</li>
            <li>hello@viaganatelle.com</li>
          </ul>
        </div>

        <div className={styles.column}>
          <h4>Hours</h4>
          <ul className={styles.plainList}>
            <li>Tue – Sat: 6pm – 11pm</li>
            <li>Sun – Mon: Closed</li>
          </ul>
        </div>
      </div>

      <div className={styles.divider} />

      <div className={styles.bottom}>
        <p>&copy; 2024 Via Ganatelle. All rights reserved.</p>
        <div className={styles.legal}>
          <Link to="/privacy">Privacy Policy</Link>
          <span>—</span>
          <Link to="/terms">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;