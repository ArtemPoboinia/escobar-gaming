import styles from "../Section.module.css"
import contactStyles from "./Contacts.module.css"

const socialLinks = [
  { name: "VK", href: "https://vk.ru/escobargaming" },
  { name: "Instagram", href: "https://www.instagram.com/cocobar_gaming/" },
  { name: "Telegram", href: "https://t.me/EscobarPabloGaming" },
]

const clubs = [
  {
    name: "Пушкин",
    address: "Кузьминское шоссе, 66Д",
    phone: "+7 (931) 999-30-00",
    phoneHref: "+79319993000",
  },
  {
    name: "Славянка",
    address: "Территория Детскосельский, Муромская улица, 2",
    phone: "+7 (966) 920-30-00",
    phoneHref: "+79669203000",
  },
  {
    name: "Санкт-Петербург",
    address: "Санкт-Петербургский проспект, 8/9АБ",
    phone: "+7 (960) 272-30-00",
    phoneHref: "+79602723000",
  },
]

function Contacts() {
  return (
    <section
      className={styles.section}
      id="contacts"
      aria-labelledby="contacts-title"
    >
      <header className={contactStyles.heading}>
        <div>
          <p className={contactStyles.eyebrow}>ЖДЁМ ТЕБЯ В ГОСТИ</p>
          <h2 className={styles.title} id="contacts-title">
            Контакты
          </h2>
        </div>
        <span className={contactStyles.clubCount}>3 клуба</span>
      </header>

      <div className={contactStyles.clubGrid}>
        {clubs.map((club, index) => {
          const mapUrl = `https://yandex.ru/maps/?text=${encodeURIComponent(
            `${club.name}, ${club.address}`,
          )}`

          return (
            <article className={contactStyles.clubCard} key={club.name}>
              <div className={contactStyles.cardTop}>
                <span className={contactStyles.clubNumber}>
                  КЛУБ 0{index + 1}
                </span>
                <span className={contactStyles.pin} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx="12"
                      cy="10"
                      r="2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </span>
              </div>

              <p className={contactStyles.brandName}>Escobar Gaming</p>
              <h3 className={contactStyles.clubName}>{club.name}</h3>
              <p className={contactStyles.address}>{club.address}</p>

              <a className={contactStyles.phone} href={`tel:${club.phoneHref}`}>
                <span className={contactStyles.detailLabel}>Телефон</span>
                {club.phone}
              </a>

              <a
                className={contactStyles.mapLink}
                href={mapUrl}
                target="_blank"
                rel="noreferrer"
              >
                Построить маршрут
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          )
        })}
      </div>

      <nav className={contactStyles.socialSection} aria-label="Социальные сети">
        <span className={contactStyles.socialHeading}>Мы в соцсетях</span>
        <div className={contactStyles.socialLinks}>
          {socialLinks.map((link) => (
            <a
              className={contactStyles.socialLink}
              href={link.href}
              key={link.name}
              target="_blank"
              rel="noreferrer"
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>

    </section>
  )
}

export default Contacts
