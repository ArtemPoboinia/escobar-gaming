import styles from "../Section.module.css"

function CurrentPromotions() {
  return (
    <section
      className={styles.section}
      id="current-promotions"
      aria-labelledby="current-promotions-title"
    >
      <h2 className={styles.title} id="current-promotions-title">
        Актуальные акции
      </h2>
    </section>
  )
}

export default CurrentPromotions
