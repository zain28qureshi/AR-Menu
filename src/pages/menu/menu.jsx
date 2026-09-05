import { useState, useEffect } from "react";
import styles from "./menu.module.css";
import Dish3DModal from "../../components/dish3d/dishmodal";

const categories = [
  {
    id: "starters",
    title: "Starters",
    items: [
      {
        name: "Seared Scallops",
        desc: "Cauliflower purée, brown butter, hazelnut",
        price: 28,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Beef Tartare",
        desc: "Dijon, capers, egg yolk, sourdough crisp",
        price: 22,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Burrata",
        desc: "Heirloom tomato, basil oil, aged balsamic",
        price: 19,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Foie Gras Terrine",
        desc: "Brioche, fig compote, sauternes gelée",
        price: 26,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Tuna Crudo",
        desc: "Blood orange, chili oil, fennel",
        price: 24,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
    ],
  },
  {
    id: "soups",
    title: "Soups",
    items: [
      {
        name: "French Onion Soup",
        desc: "Gruyère, sourdough crouton",
        price: 16,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Wild Mushroom Velouté",
        desc: "Truffle oil, chive",
        price: 15,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Chilled Pea Soup",
        desc: "Mint, crème fraîche",
        price: 14,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
    ],
  },
  {
    id: "mains",
    title: "Mains",
    items: [
      {
        name: "Duck Breast",
        desc: "Roasted beets, red wine jus",
        price: 34,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Wild Mushroom Risotto",
        desc: "Parmesan, black truffle",
        price: 24,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Grilled Sea Bass",
        desc: "Fennel, saffron beurre blanc",
        price: 36,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Braised Short Rib",
        desc: "Root vegetables, red wine reduction",
        price: 32,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Rack of Lamb",
        desc: "Rosemary jus, roasted garlic",
        price: 38,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Roasted Chicken Supreme",
        desc: "Wild mushroom, jus gras",
        price: 29,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
    ],
  },
  {
    id: "sides",
    title: "Sides",
    items: [
      {
        name: "Truffle Fries",
        desc: "Parmesan, herbs",
        price: 12,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Roasted Root Vegetables",
        desc: "Thyme, honey glaze",
        price: 11,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Creamed Spinach",
        desc: "Nutmeg, cream",
        price: 10,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Pommes Purée",
        desc: "Butter, cream",
        price: 10,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
    ],
  },
  {
    id: "desserts",
    title: "Desserts",
    items: [
      {
        name: "Tarte Tatin",
        desc: "Crème fraîche, vanilla",
        price: 14,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Dark Chocolate Fondant",
        desc: "Salted caramel, pistachio",
        price: 15,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Crème Brûlée",
        desc: "Madagascar vanilla bean",
        price: 13,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Lemon Tart",
        desc: "Meringue, raspberry coulis",
        price: 13,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Cheese Selection",
        desc: "Seasonal accompaniments",
        price: 18,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
    ],
  },
  {
    id: "wine",
    title: "Cold Drinks and Coffee",
    items: [
      {
        name: "House Red",
        desc: "Glass / Bottle",
        price: "12 / 48",
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "House White",
        desc: "Glass / Bottle",
        price: "12 / 48",
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Champagne",
        desc: "By the glass",
        price: 22,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Espresso",
        desc: "",
        price: 5,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
      {
        name: "Herbal Tea Selection",
        desc: "",
        price: 6,
        modelGlb: "/models/test-cube.glb",
        modelUsdz: "/models/test-cube.usdz",
      },
    ],
  },
];

const Menu = () => {
  const [activeId, setActiveId] = useState(categories[0].id);
  const [active3DItem, setActive3DItem] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px" },
    );

    categories.forEach((cat) => {
      const el = document.getElementById(cat.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className={styles.page}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>À La Carte</span>
          <h1 className={styles.title}>Our Menu</h1>
        </div>

        <nav className={styles.categoryNav}>
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className={`${styles.navLink} ${activeId === cat.id ? styles.navLinkActive : ""}`}
            >
              {cat.title}
            </a>
          ))}
        </nav>

        {categories.map((cat) => (
          <div key={cat.id} id={cat.id} className={styles.section}>
            <h3 className={styles.sectionTitle}>{cat.title}</h3>
            <ul className={styles.list}>
              {cat.items.map((item, i) => (
                <li
                  key={i}
                  className={`${styles.item} ${i === cat.items.length - 1 ? styles.lastItem : ""}`}
                >
                  <div className={styles.itemHeader}>
                    <span className={styles.itemName}>{item.name}</span>
                    <span className={styles.dots} />
                    <span className={styles.price}>{item.price}</span>
                  </div>
                  {item.desc && <p className={styles.desc}>{item.desc}</p>}

                  {item.modelGlb && (
                    <button
                      className={styles.ARButton}
                      onClick={() => setActive3DItem(item)}
                    >
                      View in 3D/AR
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <Dish3DModal item={active3DItem} onClose={() => setActive3DItem(null)} />
    </>
  );
};

export default Menu;