import { useState } from "react"
import sectionStyles from "../Section.module.css"
import styles from "./Reviews.module.css"

const yandexMapsUrl = "https://yandex.ru/maps/"
const visibleReviewsCount = 3

const reviewExamples = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 },
]

function ReviewCard() {
  return (
    <article className={styles.reviewCard}>
      <header className={styles.reviewHeader}>
        <span className={styles.avatar} aria-hidden="true">
          Г
        </span>
        <div className={styles.reviewer}>
          <h3>Имя гостя</h3>
          <p>Дата отзыва</p>
        </div>
        <span className={styles.source}>Яндекс Карты</span>
      </header>
      <p className={styles.stars} aria-label="Пример отображения оценки">
        ★★★★★
      </p>
      <p className={styles.reviewText}>
        Здесь будет текст реального отзыва посетителя клуба.
      </p>
    </article>
  )
}

function Reviews() {
  const [showAllReviews, setShowAllReviews] = useState(false)
  const initialReviews = reviewExamples.slice(0, visibleReviewsCount)
  const additionalReviews = reviewExamples.slice(visibleReviewsCount)

  return (
    <section
      className={sectionStyles.section}
      id="reviews"
      aria-labelledby="reviews-title"
    >
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>МНЕНИЯ НАШИХ ГОСТЕЙ</p>
          <h2 className={sectionStyles.title} id="reviews-title">
            Отзывы
          </h2>
        </div>
        <span className={styles.demoBadge}>Пример макета</span>
      </header>

      <div className={styles.reviewGrid} id="reviews-list">
        {initialReviews.map((review) => (
          <ReviewCard key={review.id} />
        ))}
        <div
          className={styles.additionalReviews}
          aria-expanded={showAllReviews}
          aria-hidden={!showAllReviews}
          inert={!showAllReviews}
        >
          <div className={styles.additionalReviewsInner}>
            <div className={styles.additionalReviewsGrid}>
              {additionalReviews.map((review) => (
                <ReviewCard key={review.id} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        {reviewExamples.length > visibleReviewsCount && (
          <button
            className={styles.moreButton}
            type="button"
            aria-expanded={showAllReviews}
            aria-controls="reviews-list"
            onClick={() => setShowAllReviews((show) => !show)}
          >
            {showAllReviews ? "Скрыть отзывы" : "Показать ещё отзывы"}
          </button>
        )}
        <a
          className={styles.yandexButton}
          href={yandexMapsUrl}
          target="_blank"
          rel="noreferrer"
        >
          Все отзывы на Яндекс Картах
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <p className={styles.disclaimer}>
        Демонстрационный макет: замените карточки реальными отзывами и укажите
        ссылку на карточку клуба в Яндекс Картах.
      </p>
    </section>
  )
}

export default Reviews
