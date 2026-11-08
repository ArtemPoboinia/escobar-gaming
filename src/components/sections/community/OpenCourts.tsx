import styles from "../Section.module.css"

function OpenCourts() {
  return (
    <section
      className={styles.section}
      id="open-courts"
      aria-labelledby="open-courts-title"
    >
      <h2 className={styles.title} id="open-courts-title">
        Наши площадки
      </h2>
    </section>
  )
}

export default OpenCourts
