import styles from "./Footer.module.css"

function Footer() {
  return (
    <footer className={styles.footer}>
      <h2 className={styles.title}>Escobar Gaming</h2>
      <p className={styles.copyright}>© Escobar Gaming</p>
    </footer>
  )
}

export default Footer
