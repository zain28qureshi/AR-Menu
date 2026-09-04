import { Link } from "react-router-dom";
import styles from "./philosophy.module.css";

const Philosophy = () => {
  return (
    <section className={styles.philosophy}>
      <span className={styles.eyebrow}>Our Philosophy</span>
      <h2 className={styles.heading}>
        Simplicity, done with intention.
      </h2>
      <p className={styles.text}>
        Via Ganatelle was born from a belief that great food doesn't need
        embellishment — only honesty. We work with seasonal, local
        ingredients and let each dish speak on its own terms, prepared with
        the quiet discipline of European tradition.
      </p>
      <div className={styles.divider} />
      <Link to="/about" className={styles.button}>
        about us
      </Link>
    </section>
  );
};

export default Philosophy;