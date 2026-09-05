import styles from "./dishmodal.module.css";

const Dish3DModal = ({ item, onClose }) => {
  if (!item) return null;

  return (
    <div className={styles.overlay}>
      <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
        ✕
      </button>

      <model-viewer
        src={item.modelGlb}
        ios-src={item.modelUsdz}
        ar
        ar-modes="webxr scene-viewer quick-look"
        camera-controls
        auto-rotate
        class={styles.viewer}
      >
        <button slot="ar-button" className={styles.arButton}>
          View in AR
        </button>
      </model-viewer>

      <h3 className={styles.dishName}>{item.name}</h3>
    </div>
  );
};

export default Dish3DModal;