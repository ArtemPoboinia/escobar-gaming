import { useEffect, useRef, useState } from "react"
import sectionStyles from "../Section.module.css"
import styles from "./News.module.css"
import { getNews } from "../../../api"
import { useSanity } from "../../../useSanity"
import { urlFor } from "../../../sanity"

function News() {
  const newsTrackRef = useRef<HTMLDivElement>(null)
  const [canScrollBack, setCanScrollBack] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(true)
  const { data: newsItems, loading, error } = useSanity(getNews)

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

  useEffect(() => {
    updateScrollControls()
  }, [newsItems])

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
          {loading && (
            <p className={styles.emptyState} role="status">Загрузка новостей...</p>
          )}
          {!loading && error && (
            <p className={styles.emptyState} role="alert">Не удалось загрузить новости</p>
          )}
          {!loading && !error && newsItems?.length === 0 && (
            <p className={styles.emptyState}>Новостей пока нет</p>
          )}
          {newsItems?.map((item) => (
            <article className={styles.newsCard} key={item._id}>
              <div
                className={styles.newsImage}
                style={
                  item.image
                    ? {
                        backgroundImage: `linear-gradient(145deg, rgb(23 26 29 / 10%), rgb(23 26 29 / 85%)), url("${urlFor(item.image).width(800).height(450).url()}")`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                      }
                    : undefined
                }
              >
                <span className={styles.imageLabel}>{item.category}</span>
              </div>
              <div className={styles.newsContent}>
                <time className={styles.date} dateTime={item.date}>
                  {new Intl.DateTimeFormat("ru-RU", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }).format(new Date(`${item.date}T00:00:00`))}
                </time>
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
