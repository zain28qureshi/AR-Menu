import styles from "./about.module.css";
import storyImg from "../../assets/about-story.jpg";
import chefImg from "../../assets/about-chef.jpg";
import galleryImg1 from "../../assets/about-gallery-1.jpg";
import galleryImg2 from "../../assets/about-gallery-2.jpg";
import { Link } from "react-router-dom";

const values = [
  {
    title: "Seasonal Sourcing",
    text: "Ingredients chosen at their peak, from growers and producers we trust.",
  },
  {
    title: "Old-World Technique",
    text: "Classical methods honored, never rushed for the sake of convenience.",
  },
  {
    title: "Considered Service",
    text: "Attentive without intrusion — hospitality that lets the food lead.",
  },
];

const About = () => {
  const values = [
  {
    title: "Seasonal Sourcing",
    text: "Ingredients chosen at their peak, from growers and producers we trust.",
  },
  {
    title: "Old-World Technique",
    text: "Classical methods honored, never rushed for the sake of convenience.",
  },
  {
    title: "Considered Service",
    text: "Attentive without intrusion — hospitality that lets the food lead.",
  },
];
  return (
    <>
      <div className={styles.page}>
             
              <div className={styles.hero}>
                <img src={storyImg} alt="" className={styles.heroImg} />
                <div className={styles.heroOverlay} />
                <div className={styles.heroContent}>
                  <span className={styles.eyebrow}>Since 2024</span>
                  <h1 className={styles.heroTitle}>Our Story</h1>
                </div>
              </div>
      
              <div className={styles.story}>
                <div className={styles.storyText}>
                  <span className={styles.eyebrow}>How It Began</span>
                  <h2 className={styles.storyHeading}>
                    A Quiet Pursuit of Something Honest
                  </h2>
                  <p className={styles.storyParagraph}>
                    Via Ganatelle began not as a business plan, but as a
                    conviction — that European cooking, done with patience and
                    restraint, still has something to say. We opened our doors
                    in 2024 with a small kitchen, a shorter menu, and a belief
                    that fewer things done well outlast a hundred done quickly.
                  </p>
                  <p className={styles.storyParagraph}>
                    Every element of the room, every dish on the table, is
                    considered before it is served. Nothing is accidental.
                  </p>
                </div>
                <div className={styles.storyImageWrap}>
                  <img src={storyImg} alt="Restaurant interior" className={styles.storyImage} />
                </div>
              </div>
      
              <div className={styles.quoteSection}>
                <p className={styles.quote}>
                  “Cooking, at its best, disappears — leaving only the
                  experience of the guest at the table.”
                </p>
                <span className={styles.quoteAttribution}>— Founder, Via Ganatelle</span>
              </div>
      
              <div className={styles.values}>
                <span className={styles.eyebrowCenter}>What We Believe</span>
                <div className={styles.valuesGrid}>
                  {values.map((v, i) => (
                    <div key={i} className={styles.valueItem}>
                      <span className={styles.valueNumber}>{`0${i + 1}`}</span>
                      <h3 className={styles.valueTitle}>{v.title}</h3>
                      <p className={styles.valueText}>{v.text}</p>
                      
                    </div>
                  ))}
                  
                </div>
                <div className={styles.buttons}>
                   <Link to="/contact" className={styles.button1}>
                    Contact Us
                  </Link>
                   
                  </div>
              </div>
      
              <div className={styles.chef}>
                <div className={styles.chefImageWrap}>
                  <img src={chefImg} alt="Head Chef" className={styles.chefImage} />
                </div>
                <div className={styles.chefText}>
                  <span className={styles.eyebrow}>Meet the Chef</span>
                  <h2 className={styles.chefHeading}>Étienne Marchand</h2>
                  <p className={styles.chefBio}>
                    Trained in Lyon and later at a Michelin-starred kitchen in
                    Paris, Étienne brings two decades of classical technique
                    to Via Ganatelle — tempered by a belief that restraint is
                    often the harder, better choice.
                  </p>
                </div>
              </div>
      
              <div className={styles.gallery}>
                <img src={galleryImg1} alt="" className={styles.galleryImg} />
                <img src={galleryImg2} alt="" className={styles.galleryImg} />
              </div>
            </div>

      
    </>
  );
};

export default About;