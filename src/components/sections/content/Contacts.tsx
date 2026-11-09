import styles from "../Section.module.css"

function Contacts() {
  return (
    <section
      className={styles.section}
      id="contacts"
      aria-labelledby="contacts-title"
    >
      <h2 className={styles.title} id="contacts-title">
        Контакты
      </h2>
    </section>
  )
}

export default Contacts
