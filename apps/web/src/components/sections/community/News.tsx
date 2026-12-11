import { type KeyboardEvent, type TouchEvent, useEffect, useRef, useState } from "react"
import sectionStyles from "../Section.module.css"
import styles from "./News.module.css"
import { getNews, type NewsItem } from "../../../api"
import { useSanity } from "../../../useSanity"
import { urlFor } from "../../../sanity"

function formatNewsDate(date: string) {
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`))
}

function getNewsSummary(description: string) {
  const characters = Array.from(description.trim().replace(/\s+/gu, " "))
  if (characters.length <= 100) return characters.join("")

  const preview = characters.slice(0, 99).join("")
  const lastSpace = preview.lastIndexOf(" ")
  const summary = lastSpace > 0 ? preview.slice(0, lastSpace) : preview
  return `${summary.trimEnd()}…`
}

function getNewsImageStyle(item: NewsItem, fit: "cover" | "contain" = "cover") {
  return item.image
    ? {
        backgroundImage: `linear-gradient(145deg, rgb(23 26 29 / 5%), rgb(23 26 29 / 50%)), url("${urlFor(item.image).width(1600).fit("max").url()}")`,
        backgroundSize: fit,
        backgroundPosition: "center",
      }
    : undefined
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  const path =
    direction === "left" ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"

  return (
    <svg
      className={styles.sliderIcon}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function News() {
  const newsTrackRef = useRef<HTMLDivElement>(null)
  const newsDialogRef = useRef<HTMLDialogElement>(null)
  const dialogContentRef = useRef<HTMLDivElement>(null)
  const touchStartXRef = useRef<number | null>(null)
  const [canScrollBack, setCanScrollBack] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(true)
  const [canScrollNewsContent, setCanScrollNewsContent] = useState(false)
  const [canScrollNewsContentBack, setCanScrollNewsContentBack] = useState(false)
  const [selectedNewsIndex, setSelectedNewsIndex] = useState<number | null>(null)
  const { data: newsItems, loading, error } = useSanity(getNews)
  const items = newsItems ?? []
  const selectedNews =
    selectedNewsIndex === null ? null : items[selectedNewsIndex] ?? null
  const isNewsDialogOpen = selectedNews !== null

  function updateScrollControls() {
    const track = newsTrackRef.current
    if (!track) return

    setCanScrollBack(track.scrollLeft > 1)
    setCanScrollForward(
      track.scrollLeft + track.clientWidth < track.scrollWidth - 1,
    )
  }

  function updateNewsContentScrollHint() {
    const content = dialogContentRef.current
    if (!content) return

    const hasScrollableContent =
      content.scrollHeight > content.clientHeight + 1
    setCanScrollNewsContent(
      hasScrollableContent &&
        content.scrollTop + content.clientHeight < content.scrollHeight - 1,
    )
    setCanScrollNewsContentBack(hasScrollableContent && content.scrollTop > 1)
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

  function navigateNews(direction: -1 | 1) {
    setSelectedNewsIndex((currentIndex) => {
      if (currentIndex === null) return currentIndex
      return Math.max(0, Math.min(items.length - 1, currentIndex + direction))
    })
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      navigateNews(-1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      navigateNews(1)
    }
  }

  function handleTouchStart(event: TouchEvent<HTMLDialogElement>) {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null
  }

  function handleTouchEnd(event: TouchEvent<HTMLDialogElement>) {
    const startX = touchStartXRef.current
    touchStartXRef.current = null
    if (startX === null) return

    const distance = event.changedTouches[0].clientX - startX
    if (distance > 50) navigateNews(-1)
    if (distance < -50) navigateNews(1)
  }

  useEffect(() => {
    updateScrollControls()
  }, [newsItems])

  useEffect(() => {
    const dialog = newsDialogRef.current
    if (!dialog) return

    if (selectedNews && !dialog.open) {
      dialog.showModal()
    } else if (!selectedNews && dialog.open) {
      dialog.close()
    }
  }, [selectedNews])

  useEffect(() => {
    if (!isNewsDialogOpen) return

    const scrollPosition = window.scrollY
    const body = document.body
    const root = document.documentElement
    const previousBodyOverflow = body.style.overflow
    const previousRootOverflow = root.style.overflow

    body.style.overflow = "hidden"
    root.style.overflow = "hidden"

    return () => {
      body.style.overflow = previousBodyOverflow
      root.style.overflow = previousRootOverflow
      window.scrollTo(0, scrollPosition)
    }
  }, [isNewsDialogOpen])

  useEffect(() => {
    const content = dialogContentRef.current
    if (!selectedNews || !content) {
      setCanScrollNewsContent(false)
      setCanScrollNewsContentBack(false)
      return
    }

    const resizeObserver = new ResizeObserver(updateNewsContentScrollHint)
    resizeObserver.observe(content)
    Array.from(content.children).forEach((child) =>
      resizeObserver.observe(child),
    )
    window.addEventListener("resize", updateNewsContentScrollHint)
    updateNewsContentScrollHint()

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener("resize", updateNewsContentScrollHint)
    }
  }, [selectedNews])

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
          <Chevron direction="left" />
        </button>
        <div
          className={styles.newsGrid}
          id="news-carousel"
          ref={newsTrackRef}
          onScroll={updateScrollControls}
          role="region"
          aria-roledescription="карусель"
          aria-label="Новости клуба"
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
            <article
              className={styles.newsCard}
              key={item._id}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-label={`Открыть новость: ${item.title}`}
              onClick={() => setSelectedNewsIndex(items.indexOf(item))}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  setSelectedNewsIndex(items.indexOf(item))
                }
              }}
            >
              <div
                className={styles.newsImage}
                style={getNewsImageStyle(item)}
              >
                <span className={styles.imageLabel}>{item.category}</span>
              </div>
              <div className={styles.newsContent}>
                <time className={styles.date} dateTime={item.date}>
                  {formatNewsDate(item.date)}
                </time>
                <h3 className={styles.newsTitle}>{item.title}</h3>
                <p className={styles.description}>
                  {getNewsSummary(item.description)}
                </p>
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
          <Chevron direction="right" />
        </button>
      </div>
      <dialog
        className={styles.newsDialog}
        ref={newsDialogRef}
        aria-labelledby="selected-news-title"
        onClose={() => setSelectedNewsIndex(null)}
        onKeyDown={handleDialogKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedNewsIndex(null)
          }
        }}
      >
        {selectedNews && selectedNewsIndex !== null && (
          <>
            <button
              className={styles.dialogClose}
              type="button"
              aria-label="Закрыть новость"
              onClick={() => setSelectedNewsIndex(null)}
            >
              ×
            </button>
            <div className={styles.dialogLayout}>
              <button
                className={`${styles.sliderButton} ${styles.dialogPrevious}`}
                type="button"
                aria-label="Предыдущая новость"
                onClick={() => navigateNews(-1)}
                disabled={selectedNewsIndex === 0}
              >
                <Chevron direction="left" />
              </button>
              <article className={styles.dialogArticle}>
                <div
                  className={styles.dialogImage}
                  style={getNewsImageStyle(selectedNews, "contain")}
                >
                  <span className={styles.imageLabel}>
                    {selectedNews.category}
                  </span>
                </div>
                <div
                  className={styles.dialogContent}
                  ref={dialogContentRef}
                  data-scroll-hint={canScrollNewsContent}
                  data-scroll-hint-top={canScrollNewsContentBack}
                  onScroll={updateNewsContentScrollHint}
                >
                  <time className={styles.date} dateTime={selectedNews.date}>
                    {formatNewsDate(selectedNews.date)}
                  </time>
                  <h2 className={styles.dialogTitle} id="selected-news-title">
                    {selectedNews.title}
                  </h2>
                  <p className={`${styles.description} ${styles.dialogDescription}`}>
                    {selectedNews.details || selectedNews.description}
                  </p>
                </div>
              </article>
              <button
                className={`${styles.sliderButton} ${styles.dialogNext}`}
                type="button"
                aria-label="Следующая новость"
                onClick={() => navigateNews(1)}
                disabled={selectedNewsIndex === items.length - 1}
              >
                <Chevron direction="right" />
              </button>
            </div>
          </>
        )}
      </dialog>
    </section>
  )
}

export default News
