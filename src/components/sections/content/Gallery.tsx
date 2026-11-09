import styles from "../Section.module.css"

function Gallery() {
  return (
    <section
      className={styles.section}
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <h2 className={styles.title} id="gallery-title">
        Галерея
      </h2>
    </section>
  )
}

export default Gallery
