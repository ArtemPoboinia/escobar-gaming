import brandIcon from "../../EscobarGaming_V5_BLACK.svg"
import styles from "./Header.module.css"

function Header() {
  return (
    <header className={styles.header} id="top">
      <div className={styles.brand}>
        <span className={styles.brandIcon} aria-hidden="true">
          <img className={styles.brandImage} src={brandIcon} alt="" />
        </span>
        <div>
          <p className={styles.eyebrow}>Компьютерный клуб</p>
          <h1 className={styles.title}>Escobar Gaming</h1>
        </div>
      </div>
      <nav className={styles.navigation} aria-label="Основная навигация">
        <a className={styles.link} href="#news">Новости</a>
        <a className={styles.link} href="#catalog">Каталог</a>
        <a className={styles.link} href="#current-promotions">Актуальные акции</a>
        <a className={styles.link} href="#pc-configurations">Конфигурации ПК</a>
        <a className={styles.link} href="#tournaments">Турниры</a>
        <a className={styles.link} href="#open-courts">Открытые площадки</a>
        <a className={styles.link} href="#gallery">Галерея</a>
        <a className={styles.link} href="#reviews">Отзывы</a>
        <a className={styles.link} href="#contacts">Контакты</a>
      </nav>
    </header>
  )
}

export default Header
