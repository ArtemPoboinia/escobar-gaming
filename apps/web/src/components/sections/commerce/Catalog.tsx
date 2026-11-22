import styles from "./Catalog.module.css";

type TariffRate = {
  type: string;
  price: string;
};

type Tariff = {
  title: string;
  hours: string;
  rates: TariffRate[];
};

type Location = {
  address: string;
  tariffs: Tariff[];
  consoleTariffs: TariffRate[];
};

const locations: Location[] = [
  {
    address: "Пушкин, Кузьминское ш., 66Д",
    tariffs: [
      {
        title: "1 ЧАС",
        hours: "ВЕСЬ ДЕНЬ",
        rates: [
          { type: "VIP 1", price: "190 / 210" },
          { type: "VIP 2", price: "175 / 195" },
          { type: "ОБЩИЙ ЗАЛ", price: "145 / 165" },
        ],
      },
      {
        title: "3 ЧАСА",
        hours: "08:00 – 17:00",
        rates: [
          { type: "VIP 1", price: "480 / 530" },
          { type: "VIP 2", price: "450 / 510" },
          { type: "ОБЩИЙ ЗАЛ", price: "360 / 400" },
        ],
      },
      {
        title: "3 ЧАСА",
        hours: "18:00 – 23:00",
        rates: [
          { type: "VIP 1", price: "490 / 540" },
          { type: "VIP 2", price: "470 / 530" },
          { type: "ОБЩИЙ ЗАЛ", price: "380 / 420" },
        ],
      },
      {
        title: "5 ЧАСОВ",
        hours: "08:00 – 16:00",
        rates: [
          { type: "VIP 1", price: "730 / 780" },
          { type: "VIP 2", price: "800 / 840" },
          { type: "ОБЩИЙ ЗАЛ", price: "620 / 660" },
        ],
      },
      {
        title: "НОЧЬ",
        hours: "22:00 – 0:00",
        rates: [
          { type: "VIP 1", price: "1100 / 1190" },
          { type: "VIP 2", price: "910 / 1100" },
          { type: "ОБЩИЙ ЗАЛ", price: "720 / 760" },
        ],
      },
    ],
    consoleTariffs: [
      { type: "1 ЧАС", price: "350 ₽" },
      { type: "3 ЧАСА", price: "900 ₽" },
    ],
  },
  {
    address: "Славянка, Тер. Детскосельский, Муромская улица 2",
    tariffs: [
      {
        title: "1 ЧАС",
        hours: "ВЕСЬ ДЕНЬ",
        rates: [
          { type: "VIP 3ПК", price: "210 / 230" },
          { type: "VIP 5ПК", price: "190 / 210" },
          { type: "ОБЩИЙ ЗАЛ", price: "170 / 190" },
        ],
      },
      {
        title: "3 ЧАСА",
        hours: "08:00 – 17:00",
        rates: [
          { type: "VIP 3ПК", price: "490 / 500" },
          { type: "VIP 5ПК", price: "470 / 485" },
          { type: "ОБЩИЙ ЗАЛ", price: "390 / 420" },
        ],
      },
      {
        title: "3 ЧАСА",
        hours: "18:00 – 23:00",
        rates: [
          { type: "VIP 3ПК", price: "500 / 610" },
          { type: "VIP 5ПК", price: "480 / 495" },
          { type: "ОБЩИЙ ЗАЛ", price: "410 / 440" },
        ],
      },
      {
        title: "5 ЧАСОВ",
        hours: "08:00 – 16:00",
        rates: [
          { type: "VIP 3ПК", price: "830 / 860" },
          { type: "VIP 5ПК", price: "800 / 860" },
          { type: "ОБЩИЙ ЗАЛ", price: "710 / 760" },
        ],
      },
      {
        title: "НОЧЬ",
        hours: "22:00 – 0:00",
        rates: [
          { type: "VIP 3ПК", price: "1000 / 1150" },
          { type: "VIP 5ПК", price: "920 / 1100" },
          { type: "ОБЩИЙ ЗАЛ", price: "750 / 850" },
        ],
      },
    ],
    consoleTariffs: [
      { type: "1 ЧАС", price: "400 ₽" },
      { type: "3 ЧАСА", price: "900 ₽" },
    ],
  },
  {
    address: "Санкт-Петербургский проспект 8/9АБ",
    tariffs: [
      {
        title: "1 ЧАС",
        hours: "ВЕСЬ ДЕНЬ",
        rates: [
          { type: "CAMP 2 ПК", price: "230 / 260" },
          { type: "CAMP 3 ПК", price: "220 / 250" },
          { type: "CAMP 5 ПК", price: "190 / 210" },
          { type: "ZONA 1", price: "150 / 175" },
          { type: "ZONA 2", price: "140 / 155" },
        ],
      },
      {
        title: "3 ЧАСА",
        hours: "08:00 – 17:00",
        rates: [
          { type: "CAMP 2 ПК", price: "620 / 650" },
          { type: "CAMP 3 ПК", price: "600 / 540" },
          { type: "CAMP 5 ПК", price: "480 / 530" },
          { type: "ZONA 1", price: "380 / 420" },
          { type: "ZONA 2", price: "350 / 390" },
        ],
      },
      {
        title: "3 ЧАСА",
        hours: "18:00 – 23:00",
        rates: [
          { type: "CAMP 2 ПК", price: "630 / 660" },
          { type: "CAMP 3 ПК", price: "610 / 650" },
          { type: "CAMP 5 ПК", price: "490 / 540" },
          { type: "ZONA 1", price: "390 / 430" },
          { type: "ZONA 2", price: "360 / 400" },
        ],
      },
      {
        title: "5 ЧАСОВ",
        hours: "08:00 – 16:00",
        rates: [
          { type: "CAMP 2 ПК", price: "780 / 830" },
          { type: "CAMP 3 ПК", price: "750 / 800" },
          { type: "CAMP 5 ПК", price: "730 / 780" },
          { type: "ZONA 1", price: "650 / 690" },
          { type: "ZONA 2", price: "640 / 660" },
        ],
      },
      {
        title: "НОЧЬ",
        hours: "22:00 – 0:00",
        rates: [
          { type: "CAMP 2 ПК", price: "1200 / 1300" },
          { type: "CAMP 3 ПК", price: "960 / 1100" },
          { type: "CAMP 5 ПК", price: "910 / 950" },
          { type: "ZONA 1", price: "740 / 780" },
          { type: "ZONA 2", price: "690 / 740" },
        ],
      },
    ],
    consoleTariffs: [
      { type: "1 ЧАС", price: "500 ₽" },
      { type: "2 ЧАСА", price: "800 ₽" },
      { type: "3 ЧАСА", price: "1290 ₽" },
    ],
  },
];

function TariffCards({ tariffs }: { tariffs: Tariff[] }) {
  return tariffs.map((tariff) => (
    <section
      className={styles.tariffCard}
      key={`${tariff.title}-${tariff.hours}`}
    >
      <header className={styles.tariffHeader}>
        <h4>{tariff.title}</h4>
        <p>{tariff.hours}</p>
      </header>
      <ul className={styles.tariffRows}>
        {tariff.rates.map((rate) => (
          <li className={styles.tariffRow} key={rate.type}>
            <span className={styles.tariffType}>{rate.type}</span>
            <span className={styles.tariffPrice}>{rate.price}</span>
          </li>
        ))}
      </ul>
    </section>
  ));
}

function ConsoleCard({ rates }: { rates: TariffRate[] }) {
  return (
    <section className={`${styles.tariffCard} ${styles.consoleCard}`}>
      <header className={styles.tariffHeader}>
        <h4>PS5</h4>
      </header>
      <ul className={styles.tariffRows}>
        {rates.map((rate) => (
          <li className={styles.tariffRow} key={rate.type}>
            <span className={styles.tariffType}>{rate.type}</span>
            <span className={styles.tariffPrice}>{rate.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Catalog() {
  return (
    <section
      className={styles.section}
      id="catalog"
      aria-labelledby="catalog-title"
    >
      <h2 className={styles.title} id="catalog-title">
        Каталог
      </h2>

      <div className={styles.locations}>
        {locations.map((location) => (
          <article className={styles.location} key={location.address}>
            <h3>{location.address}</h3>
            <div className={styles.tariffGrid}>
              <TariffCards tariffs={location.tariffs} />
              <ConsoleCard rates={location.consoleTariffs} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Catalog;
