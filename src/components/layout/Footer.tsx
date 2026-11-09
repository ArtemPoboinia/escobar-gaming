import brandIcon from "../../EscobarGaming_V5.svg"
import styles from "./Footer.module.css"

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <span className={styles.brandIcon} aria-hidden="true">
          <img className={styles.brandImage} src={brandIcon} alt="" />
        </span>
        <h2 className={styles.title}>Escobar Gaming</h2>
      </div>
      <p className={styles.copyright}>© Escobar Gaming</p>
    </footer>
  )
}

export default Footer
