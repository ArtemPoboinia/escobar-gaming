import { useState } from "react";
import sectionStyles from "../Section.module.css";
import styles from "./Reviews.module.css";
import { getReviews, type ReviewItem } from "../../../api";
import { useSanity } from "../../../useSanity";
import { BREAKPOINTS } from "../../../constants/breakpoints";
import { useMediaQuery } from "../../../hooks/useMediaQuery";

const yandexMapsUrl =
  "https://yandex.ru/maps/?filter=chain_id%3A211014408641&ll=30.219551%2C59.755085&mode=search&sctx=ZAAAAAgBEAAaKAoSCfa3BOCf7j1AER7BjZQt8E1AEhIJHekMjLysoT8R66urArUYjD8iBgABAgMEBSgKOABAAkgBYjxyZWxldl9waW5fc3VidGl0bGVfbXVsdGljbGFzcz1waW5fc3VidGl0bGVfbXVsdGljbGFzc19mbWxfdjNqAnJ1nQHNzMw9oAEAqAEAvQHckoZowgEMnYLrwcQGz4vXgpQGggIOZXNjb2JhciBnYW1pbmeKAgCSAgCaAgxkZXNrdG9wLW1hcHOqAkwyMTEwMTQ0MDg2NDEsNzcwNzk1Njg3NDIsMTE1NTc1NzAwMDE1LDE3MjY4OTYyNTAxNiwyMTI0Mzc4MzMyOTQsMTM5OTM3NjUwOTQ3sAIB&sll=30.219551%2C59.755085&sspn=1.175795%2C0.468988&text=escobar%20gaming&z=10.15";
const reviewExamples = [
  {
    _id: "example-1",
    name: "Имя гостя",
    date: "",
    rating: 5,
    text: "текст отзыва",
    source: "Яндекс Карты",
    order: 1,
  },
  {
    _id: "example-2",
    name: "Имя гостя",
    date: "",
    rating: 5,
    text: "текст отзыва",
    source: "Яндекс Карты",
    order: 2,
  },
  {
    _id: "example-3",
    name: "Имя гостя",
    date: "",
    rating: 5,
    text: "текст отзыва",
    source: "Яндекс Карты",
    order: 3,
  },
];

function formatReviewDate(date: string) {
  if (!date) return "Дата отзыва";
  return new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00`));
}

function ReviewCard({ review }: { review: ReviewItem }) {
  const initials = review.name.trim().charAt(0).toUpperCase() || "Г";

  return (
    <article className={styles.reviewCard}>
      <header className={styles.reviewHeader}>
        <span className={styles.avatar} aria-hidden="true">
          {initials}
        </span>
        <div className={styles.reviewer}>
          <h3>{review.name}</h3>
          <p>{formatReviewDate(review.date)}</p>
        </div>
        <span className={styles.source}>{review.source}</span>
      </header>
      <p className={styles.stars} aria-label={`Оценка: ${review.rating} из 5`}>
        {"★".repeat(review.rating)}
        {"☆".repeat(5 - review.rating)}
      </p>
      <p className={styles.reviewText}>{review.text}</p>
    </article>
  );
}

function Reviews() {
  const [showAllReviews, setShowAllReviews] = useState(false);
  const isAboveTabletBreakpoint = useMediaQuery(
    `(min-width: ${BREAKPOINTS.tablet + 1}px)`,
  );
  const visibleReviewsCount = isAboveTabletBreakpoint ? 3 : 2;
  const { data: reviews } = useSanity(getReviews);
  const items = reviews?.length ? reviews : reviewExamples;
  const initialReviews = items.slice(0, visibleReviewsCount);
  const additionalReviews = items.slice(visibleReviewsCount);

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
      </header>

      <div className={styles.reviewGrid} id="reviews-list">
        {initialReviews.map((review) => (
          <ReviewCard key={review._id} review={review} />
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
                <ReviewCard key={review._id} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        {items.length > visibleReviewsCount && (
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
    </section>
  );
}

export default Reviews;
