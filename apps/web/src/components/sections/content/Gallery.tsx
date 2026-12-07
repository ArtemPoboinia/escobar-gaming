import { type KeyboardEvent, type TouchEvent, useEffect, useRef, useState } from "react"
import styles from "../Section.module.css"
import galleryStyles from "./Gallery.module.css"
import { getGalleryPhotos, type GalleryPhoto } from "../../../api"
import { useSanity } from "../../../useSanity"
import { urlFor } from "../../../sanity"
import { useMediaQuery } from "../../../hooks/useMediaQuery"
import { TABLET_MEDIA_QUERY } from "../../../constants/breakpoints"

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

function Chevron({ direction }: { direction: "left" | "right" }) {
  const path = direction === "left" ? "M15 4 7 12l8 8" : "m9 4 8 8-8 8"

  return (
    <svg
      className={galleryStyles.dialogArrowIcon}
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

function Gallery() {
  const [showAllPhotos, setShowAllPhotos] = useState(false)
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null)
  const isTablet = useMediaQuery(TABLET_MEDIA_QUERY)
  const initialPhotoCount = isTablet ? 6 : 3
  const { data: photos } = useSanity(getGalleryPhotos)
  const items = photos?.length
    ? photos
    : galleryItems
  const photoItems = items.filter(
    (item): item is GalleryPhoto =>
      "_id" in item && "image" in item && Boolean(item.image),
  )
  const selectedPhoto =
    selectedPhotoIndex === null ? null : photoItems[selectedPhotoIndex] ?? null
  const isPhotoDialogOpen = selectedPhoto !== null
  const galleryDialogRef = useRef<HTMLDialogElement>(null)
  const touchStartXRef = useRef<number | null>(null)
  const initialItems = items.slice(0, initialPhotoCount)
  const additionalItems = items.slice(initialPhotoCount)

  function openPhoto(item: GalleryPhoto) {
    setSelectedPhotoIndex(photoItems.findIndex((photo) => photo._id === item._id))
  }

  function navigatePhoto(direction: -1 | 1) {
    setSelectedPhotoIndex((currentIndex) => {
      if (currentIndex === null) return currentIndex
      return Math.max(0, Math.min(photoItems.length - 1, currentIndex + direction))
    })
  }

  function handleDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault()
      navigatePhoto(-1)
    } else if (event.key === "ArrowRight") {
      event.preventDefault()
      navigatePhoto(1)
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
    if (distance > 50) navigatePhoto(-1)
    if (distance < -50) navigatePhoto(1)
  }

  useEffect(() => {
    const dialog = galleryDialogRef.current
    if (!dialog) return

    if (selectedPhoto && !dialog.open) {
      dialog.showModal()
    } else if (!selectedPhoto && dialog.open) {
      dialog.close()
    }
  }, [selectedPhoto])

  useEffect(() => {
    if (!isPhotoDialogOpen) return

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
  }, [isPhotoDialogOpen])

  function renderGalleryItem(
    item: (typeof galleryItems)[number] | GalleryPhoto,
  ) {
    const image = "image" in item ? item.image : undefined
    const imageContent = image ? (
      <img
        className={galleryStyles.galleryImage}
        src={urlFor(image).width(900).height(675).fit("crop").url()}
        alt=""
        loading="lazy"
      />
    ) : (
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
    )

    if (image && "_id" in item) {
      return (
        <button
          className={`${galleryStyles.galleryItem} ${galleryStyles.galleryPhotoButton}`}
          key={item._id}
          type="button"
          aria-haspopup="dialog"
          aria-label={`Открыть фотографию: ${item.title} — ${item.category}`}
          onClick={() => openPhoto(item)}
        >
          <span className={galleryStyles.imagePlaceholder} aria-hidden="true">
            {imageContent}
          </span>
        </button>
      )
    }

    return (
      <figure
        className={galleryStyles.galleryItem}
        key={"_id" in item ? item._id : item.title}
      >
        <span
          className={galleryStyles.imagePlaceholder}
          role="img"
          aria-label={`Здесь будет фотография: ${item.title}`}
        >
          {imageContent}
        </span>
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
        {initialItems.map((item) => renderGalleryItem(item))}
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

      <dialog
        className={galleryStyles.photoDialog}
        ref={galleryDialogRef}
        aria-label="Просмотр фотографий галереи"
        onClose={() => setSelectedPhotoIndex(null)}
        onKeyDown={handleDialogKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedPhotoIndex(null)
          }
        }}
      >
        {selectedPhoto && selectedPhotoIndex !== null && (
          <>
            <button
              className={galleryStyles.dialogClose}
              type="button"
              aria-label="Закрыть фотографию"
              onClick={() => setSelectedPhotoIndex(null)}
            >
              ×
            </button>
            <div className={galleryStyles.dialogLayout}>
              <button
                className={galleryStyles.dialogArrow}
                type="button"
                aria-label="Предыдущая фотография"
                onClick={() => navigatePhoto(-1)}
                disabled={selectedPhotoIndex === 0}
              >
                <Chevron direction="left" />
              </button>
              <figure className={galleryStyles.dialogPhoto}>
                <img
                  className={galleryStyles.dialogImage}
                  src={urlFor(selectedPhoto.image).width(1800).height(1350).fit("crop").url()}
                  alt={selectedPhoto.title}
                />
              </figure>
              <button
                className={galleryStyles.dialogArrow}
                type="button"
                aria-label="Следующая фотография"
                onClick={() => navigatePhoto(1)}
                disabled={selectedPhotoIndex === photoItems.length - 1}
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

export default Gallery
