import { useRef, useState } from "react"
import sectionStyles from "../Section.module.css"
import styles from "./News.module.css"

const newsItem = {
  category: "События",
  date: "12 ноября 2026",
  title: "Турнир по CS2 уже скоро",
  description:
    "Собирай команду и готовься к вечеру напряжённых матчей. Скоро расскажем подробности регистрации.",
}
const newsItems = Array.from({ length: 6 }, (_, index) => ({
  ...newsItem,
  id: index + 1,
}))

function News() {
  const newsTrackRef = useRef<HTMLDivElement>(null)
  const [canScrollBack, setCanScrollBack] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(true)

  function updateScrollControls() {
    const track = newsTrackRef.current
    if (!track) return

    setCanScrollBack(track.scrollLeft > 1)
    setCanScrollForward(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
    )
  }

  function scrollNews(direction: -1 | 1) {
    const track = newsTrackRef.current
    const firstCard = track?.firstElementChild
    if (!(track && firstCard instanceof HTMLElement)) return

    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches

    track.scrollBy({
      left: direction * (firstCard.offsetWidth + gap),
      behavior: reducedMotion ? "auto" : "smooth",
    })
  }

  return (
    <section
      className={sectionStyles.section}
      id="news"
      aria-labelledby="news-title"
    >
      <header className={styles.heading}>
        <p className={styles.eyebrow}>СОБЫТИЯ И ОБНОВЛЕНИЯ</p>
        <h2 className={sectionStyles.title} id="news-title">
          Новости клуба
        </h2>
      </header>

      <div className={styles.carousel}>
        <button
          className={styles.sliderButton}
          type="button"
          onClick={() => scrollNews(-1)}
          disabled={!canScrollBack}
          aria-controls="news-carousel"
          aria-label="Предыдущая новость"
        >
          ←
        </button>
        <div
          className={styles.newsGrid}
          id="news-carousel"
          ref={newsTrackRef}
          onScroll={updateScrollControls}
          role="region"
          aria-roledescription="карусель"
          aria-label="Новости клуба"
          tabIndex={0}
        >
          {newsItems.map((item) => (
            <article className={styles.newsCard} key={item.id}>
              <div className={styles.newsImage} aria-hidden="true">
                <span className={styles.imageLabel}>{item.category}</span>
              </div>
              <div className={styles.newsContent}>
                <time className={styles.date}>{item.date}</time>
                <h3 className={styles.newsTitle}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
        <button
          className={styles.sliderButton}
          type="button"
          onClick={() => scrollNews(1)}
          disabled={!canScrollForward}
          aria-controls="news-carousel"
          aria-label="Следующая новость"
        >
          →
        </button>
      </div>
    </section>
  )
}

export default News
