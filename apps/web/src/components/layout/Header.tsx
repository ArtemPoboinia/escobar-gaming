import { useCallback, useEffect, useRef, useState } from "react"
import brandIcon from "../../assets/brand/EscobarGaming_V5_BLACK.svg"
import styles from "./Header.module.css"

function Header() {
  const navigationRef = useRef<HTMLElement | null>(null)
  const [navigationOverflow, setNavigationOverflow] = useState({
    left: false,
    right: false,
  })

  const updateNavigationOverflow = useCallback(() => {
    const navigation = navigationRef.current
    if (!navigation) return

    const maxScrollLeft = navigation.scrollWidth - navigation.clientWidth
    const left = navigation.scrollLeft > 1
    const right = navigation.scrollLeft < maxScrollLeft - 1

    setNavigationOverflow((current) =>
      current.left === left && current.right === right
        ? current
        : { left, right },
    )
  }, [])

  useEffect(() => {
    const navigation = navigationRef.current
    if (!navigation) return

    updateNavigationOverflow()
    const resizeObserver = new ResizeObserver(updateNavigationOverflow)
    resizeObserver.observe(navigation)
    navigation.querySelectorAll("a").forEach((link) => {
      resizeObserver.observe(link)
    })

    return () => resizeObserver.disconnect()
  }, [updateNavigationOverflow])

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
      <div
        className={styles.navigationFrame}
        data-overflow-left={navigationOverflow.left}
        data-overflow-right={navigationOverflow.right}
      >
        <nav
          className={styles.navigation}
          aria-label="Основная навигация"
          ref={navigationRef}
          onScroll={updateNavigationOverflow}
        >
          <a className={styles.link} href="#news">Новости</a>
          <a className={styles.link} href="#catalog">Каталог</a>
          <a className={styles.link} href="#current-promotions">Актуальные акции</a>
          <a className={styles.link} href="#pc-configurations">Конфигурации ПК</a>
          <a className={styles.link} href="#open-courts">Открытые площадки</a>
          <a className={styles.link} href="#gallery">Галерея</a>
          <a className={styles.link} href="#reviews">Отзывы</a>
          <a className={styles.link} href="#contacts">Контакты</a>
        </nav>
      </div>
    </header>
  )
}

export default Header
