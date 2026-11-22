import { useState } from "react"
import styles from "../Section.module.css"
import galleryStyles from "./Gallery.module.css"

const galleryItems = [
  { title: "Игровая зона", category: "Общий зал" },
  { title: "VIP-зал", category: "Комфорт и игра" },
  { title: "Мощные сборки", category: "Конфигурации ПК" },
  { title: "Зона отдыха", category: "Атмосфера клуба" },
  { title: "Играй вместе", category: "Компания друзей" },
  { title: "Турнирная ночь", category: "События клуба" },
  { title: "PlayStation 5", category: "Консольная зона" },
  { title: "Детали интерьера", category: "Атмосфера клуба" },
  { title: "Игровые места", category: "Общий зал" },
  { title: "VIP-комнаты", category: "VIP-зал" },
  { title: "Перекус между играми", category: "Зона отдыха" },
  { title: "Вечер с друзьями", category: "Атмосфера клуба" },
  { title: "Зал клуба", category: "Общий зал" },
  { title: "Игровой сетап", category: "Конфигурации ПК" },
  { title: "Командная игра", category: "Компания друзей" },
]

function Gallery() {
  const [showAllPhotos, setShowAllPhotos] = useState(false)
  const firstRowItems = galleryItems.slice(0, 3)
  const secondRowItems = galleryItems.slice(3, 7)
  const additionalItems = galleryItems.slice(7)

  function renderGalleryItem(item: (typeof galleryItems)[number]) {
    return (
      <figure
        className={galleryStyles.galleryItem}
        key={item.title}
      >
        <div
          className={galleryStyles.imagePlaceholder}
          role="img"
          aria-label={`Здесь будет фотография: ${item.title}`}
        >
          <span className={galleryStyles.imageIcon} aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <rect
                x="3"
                y="4"
                width="18"
                height="16"
                rx="2"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle
                cx="8.5"
                cy="9"
                r="1.5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="m4 17 5-5 3 3 2-2 6 5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </span>
        </div>
        <figcaption className={galleryStyles.srOnly}>
          {item.title} — {item.category}
        </figcaption>
      </figure>
    )
  }

  return (
    <section
      className={styles.section}
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <header className={galleryStyles.heading}>
        <div>
          <p className={galleryStyles.eyebrow}>ЗАГЛЯНИ ВНУТРЬ КЛУБА</p>
          <h2 className={styles.title} id="gallery-title">
            Галерея
          </h2>
        </div>
      </header>

      <div className={galleryStyles.galleryGrid}>
        {firstRowItems.map((item) => renderGalleryItem(item))}
      </div>
      <div className={galleryStyles.secondRowGrid}>
        {secondRowItems.map((item) => renderGalleryItem(item))}
      </div>

      <div
        className={galleryStyles.additionalPhotos}
        id="additional-gallery-photos"
        aria-expanded={showAllPhotos}
        aria-hidden={!showAllPhotos}
        inert={!showAllPhotos}
      >
        <div className={galleryStyles.additionalPhotosInner}>
          <div className={galleryStyles.additionalPhotosGrid}>
            {additionalItems.map((item) => renderGalleryItem(item))}
          </div>
        </div>
      </div>

      <div className={galleryStyles.actions}>
        <button
          className={galleryStyles.moreButton}
          type="button"
          aria-expanded={showAllPhotos}
          aria-controls="additional-gallery-photos"
          onClick={() => setShowAllPhotos((show) => !show)}
        >
          {showAllPhotos ? "Скрыть фото" : "Показать ещё фото"}
        </button>
      </div>

    </section>
  )
}

export default Gallery
