import styles from "./CurrentPromotions.module.css";

const overnightRates = [
  { zone: "CAMP 2 ПК", weekday: "740 ₽", weekend: "790 ₽" },
  { zone: "CAMP 3 ПК", weekday: "720 ₽", weekend: "760 ₽" },
  { zone: "CAMP 5 ПК", weekday: "700 ₽", weekend: "730 ₽" },
  { zone: "ZONA 1", weekday: "610 ₽", weekend: "660 ₽" },
  { zone: "ZONA 2", weekday: "590 ₽", weekend: "640 ₽" },
];

const specialOffers = [
  { title: "Утро: 3 часа", detail: "09:00 – 12:00", price: "250 ₽" },
  { title: "Ночь: 10 часов", detail: "Среда – четверг", price: "450 ₽" },
  {
    title: "Ночь: 10 часов",
    detail: "Воскресенье – понедельник",
    price: "350 ₽",
  },
];

const rewards = [
  { title: "Деньги за отзыв", amount: "50–100 ₽" },
  { title: "Деньги за друга", amount: "50–100 ₽" },
  { title: "В день рождения", amount: "2× депозит", featured: true },
];

function CurrentPromotions() {
  return (
    <section
      className={styles.section}
      id="current-promotions"
      aria-labelledby="current-promotions-title"
    >
      <header className={styles.heading}>
        <p className={styles.eyebrow}>ИГРАЙ БОЛЬШЕ — ПЛАТИ МЕНЬШЕ</p>
        <h2 className={styles.title} id="current-promotions-title">
          Актуальные акции
        </h2>
      </header>

      <div className={styles.featuredOffers}>
        <article className={styles.overnightCard}>
          <header className={styles.offerHeading}>
            <div>
              <h3>4 часа ночью</h3>
              <p>23:00 – 01:00</p>
            </div>
            <span className={styles.dayBadge}>Будни / выходные</span>
          </header>

          <div className={styles.rateTable}>
            <div className={styles.rateHeader} aria-hidden="true">
              <span className={styles.zonaWeekdayWeekends}>Зона</span>
              <span className={styles.zonaWeekdayWeekends}>Будни</span>
              <span className={styles.zonaWeekdayWeekends}>Выходные</span>
            </div>
            {overnightRates.map((rate) => (
              <div className={styles.rateRow} key={rate.zone}>
                <span className={styles.zone}>{rate.zone}</span>
                <span>{rate.weekday}</span>
                <span>{rate.weekend}</span>
              </div>
            ))}
          </div>
        </article>

        <div className={styles.specialOffers}>
          {specialOffers.map((offer) => (
            <article
              className={styles.specialCard}
              key={`${offer.title}-${offer.detail}`}
            >
              <h3>{offer.title}</h3>
              <p className={styles.offerDetail}>{offer.detail}</p>
              <p className={styles.offerPrice}>{offer.price}</p>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.rewards}>
        {rewards.map((reward) => (
          <article
            className={`${styles.rewardCard} ${reward.featured ? styles.rewardFeatured : ""}`}
            key={reward.title}
          >
            <h3>{reward.title}</h3>
            <p>{reward.amount}</p>
          </article>
        ))}
      </div>

      <p className={styles.disclaimer}>
        Уточняй условия акций у администратора
      </p>
    </section>
  );
}

export default CurrentPromotions;
