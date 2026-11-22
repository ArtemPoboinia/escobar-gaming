import brandIcon from "../../assets/brand/EscobarGaming_V5_BLACK.svg";
import styles from "./Footer.module.css";

const socialLinks = [
  {
    name: "ВКонтакте",
    href: "https://vk.ru/escobargaming",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="m9.489.004.729-.003h3.564l.73.003.914.01.433.007.418.011.403.014.388.016.374.021.36.025.345.03.333.033c1.74.196 2.933.616 3.833 1.516.9.9 1.32 2.092 1.516 3.833l.034.333.029.346.025.36.02.373.025.588.012.41.013.644.009.915.004.98-.001 3.313-.003.73-.01.914-.007.433-.011.418-.014.403-.016.388-.021.374-.025.36-.03.345-.033.333c-.196 1.74-.616 2.933-1.516 3.833-.9.9-2.092 1.32-3.833 1.516l-.333.034-.346.029-.36.025-.373.02-.588.025-.41.012-.644.013-.915.009-.98.004-3.313-.001-.73-.003-.914-.01-.433-.007-.418-.011-.403-.014-.388-.016-.374-.021-.36-.025-.345-.03-.333-.033c-1.74-.196-2.933-.616-3.833-1.516-.9-.9-1.32-2.092-1.516-3.833l-.034-.333-.029-.346-.025-.36-.02-.373-.025-.588-.012-.41-.013-.644-.009-.915-.004-.98.001-3.313.003-.73.01-.914.007-.433.011-.418.014-.403.016-.388.021-.374.025-.36.03-.345.033-.333c.196-1.74.616-2.933 1.516-3.833.9-.9 2.092-1.32 3.833-1.516l.333-.034.346-.029.36-.025.373-.02.588-.025.41-.012.644-.013.915-.009ZM6.79 7.3H4.05c.13 6.24 3.25 9.99 8.72 9.99h.31v-3.57c2.01.2 3.53 1.67 4.14 3.57h2.84c-.78-2.84-2.83-4.41-4.11-5.01 1.28-.74 3.08-2.54 3.51-4.98h-2.58c-.56 1.98-2.22 3.78-3.8 3.95V7.3H10.5v6.92c-1.6-.4-3.62-2.34-3.71-6.92Z"
        />
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/cocobar_gaming/",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          rx="5.5"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4.25"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="17.5" cy="6.5" r="1.35" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: "Telegram",
    href: "https://t.me/EscobarPabloGaming",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M21.8 3.2 18.6 20c-.2 1.2-.9 1.5-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6 13.5l-5-1.6c-1.1-.3-1.1-1.1.2-1.6L20.7 2c1-.4 1.8.2 1.1 1.2Z"
        />
      </svg>
    ),
  },
];

const footerLinks = [
  { label: "Каталог", href: "#catalog" },
  { label: "Акции", href: "#current-promotions" },
  { label: "Конфигурации ПК", href: "#pc-configurations" },
  { label: "Отзывы", href: "#reviews" },
  { label: "Контакты", href: "#contacts" },
];

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <div className={styles.brandIdentity}>
          <span className={styles.brandIcon} aria-hidden="true">
            <img className={styles.brandImage} src={brandIcon} alt="" />
          </span>
          <h2 className={styles.title}>Escobar Gaming</h2>
        </div>
        <div className={styles.socialGroup}>
          <span className={styles.socialLabel}>Мы в соцсетях</span>
          <nav className={styles.socialLinks} aria-label="Социальные сети">
            {socialLinks.map((link) => (
              <a
                className={styles.socialLink}
                href={link.href}
                key={link.name}
                target="_blank"
                rel="noreferrer"
                aria-label={link.name}
                title={link.name}
              >
                {link.icon}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <nav className={styles.navigation} aria-label="Навигация в подвале">
        {footerLinks.map((link) => (
          <a className={styles.navigationLink} href={link.href} key={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className={styles.footerBottom}>
        <p className={styles.copyright}>
          © {currentYear} Escobar Gaming
        </p>
        <a className={styles.backToTop} href="#top">
          Наверх <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}

export default Footer;
