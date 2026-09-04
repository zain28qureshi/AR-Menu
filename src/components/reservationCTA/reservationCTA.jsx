import styles from "./reservationCTA.module.css";
import { Link } from "react-router-dom";

const ReservationCTA = () => {
  return (
    <section className={styles.cta}>
      <span className={styles.eyebrow}>Join Us</span>
      <h2 className={styles.heading}>Reserve Your Table</h2>
      <p className={styles.text}>
        Whether an intimate dinner or a special occasion, we look forward
        to hosting you.
      </p>
      <Link to="/reservation" className={styles.button}>
        Make a Reservation
      </Link>
    </section>
  );
};

export default ReservationCTA;