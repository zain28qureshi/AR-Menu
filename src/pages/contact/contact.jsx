import styles from "./contact.module.css";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: wire this up to a real backend/email service later
    console.log("Contact form submitted:", formData);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <span className={styles.eyebrow}>Get in Touch</span>
        <h1 className={styles.title}>Contact Us</h1>
        <p className={styles.subtitle}>
          For reservations, please use our booking page. For everything
          else, we'd love to hear from you.
        </p>
      </div>

      <div className={styles.split}>
        <div className={styles.info}>
          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Address</span>
            <p className={styles.infoText}>12 Rue de la Paix<br />Paris, France</p>
          </div>

          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Phone</span>
            <p className={styles.infoText}>+33 1 42 60 30 30</p>
          </div>

          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Email</span>
            <p className={styles.infoText}>hello@viaganatelle.com</p>
          </div>

          <div className={styles.infoBlock}>
            <span className={styles.infoLabel}>Hours</span>
            <p className={styles.infoText}>
              Tue – Sat: 6pm – 11pm<br />
              Sun – Mon: Closed
            </p>
          </div>

          <div className={styles.note}>
            <p>
              For parties larger than 10, or private dining inquiries,
              please contact us directly by phone.
            </p>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;