import styles from "../Section.module.css"

function PcConfigurations() {
  return (
    <section
      className={styles.section}
      id="pc-configurations"
      aria-labelledby="pc-configurations-title"
    >
      <h2 className={styles.title} id="pc-configurations-title">
        Конфигурации ПК
      </h2>
    </section>
  )
}

export default PcConfigurations
