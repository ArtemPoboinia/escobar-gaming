import styles from "../Section.module.css"

function Reviews() {
  return (
    <section
      className={styles.section}
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <h2 className={styles.title} id="reviews-title">
        Отзывы
      </h2>
    </section>
  )
}

export default Reviews
