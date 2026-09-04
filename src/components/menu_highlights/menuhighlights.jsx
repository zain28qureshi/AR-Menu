import styles from "./highlights.module.css";
import dish1 from "../../assets/dish-1.jpg";
import dish2 from "../../assets/dish-2.jpg";
import dish3 from "../../assets/dish-3.jpg";
import dish4 from "../../assets/dish-4.jpg";
import { Link } from "react-router-dom";

const dishes = [
  {
    img: dish1,
    name: "Seared Scallops",
    detail: "Cauliflower purée, brown butter, hazelnut",
    price: "28",
    featured: true,
  },
  {
    img: dish2,
    name: "Duck Breast",
    detail: "Roasted beets, red wine jus",
    price: "34",
  },
  {
    img: dish3,
    name: "Wild Mushroom Risotto",
    detail: "Parmesan, black truffle",
    price: "24",
  },
  {
    img: dish4,
    name: "Tarte Tatin",
    detail: "Crème fraîche, vanilla",
    price: "14",
  },
];

const MenuHighlights = () => {
  return (
    <section className={styles.section}>
      <span className={styles.eyebrow}>From the Menu</span>
      <h2 className={styles.heading}>Signature Dishes</h2>

      <div className={styles.grid}>
        {dishes.map((dish, i) => (
          <div
            key={i}
            className={`${styles.item} ${dish.featured ? styles.featured : ""}`}
          >
            <div className={styles.imageWrap}>
              <img src={dish.img} alt={dish.name} className={styles.image} />
            </div>
            <div className={styles.info}>
              <h3 className={styles.name}>{dish.name}</h3>
              <p className={styles.detail}>{dish.detail}</p>
            </div>
            <span className={styles.price}>{dish.price}</span>
          </div>
          
        ))}
      </div>
      <div className={styles.footer}>
  <Link to="/menu" className={styles.menuBtn}>
    View Full Menu
  </Link>
</div>
    </section>
  );
};

export default MenuHighlights;