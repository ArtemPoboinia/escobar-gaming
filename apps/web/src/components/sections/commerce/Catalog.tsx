import styles from "./Catalog.module.css";
import { getCatalog } from "../../../api";
import { useSanity } from "../../../useSanity";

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
  const { data, loading, error } = useSanity(getCatalog);
  const locations: Location[] =
    data?.map((location) => ({
      address: location.address,
      tariffs: location.columns.map((column) => ({
        title: column.title,
        hours: column.subtitle ?? "",
        rates: column.rows.map((row) => ({
          type: row.zone,
          price: row.priceAlt
            ? `${row.price} / ${row.priceAlt}`
            : String(row.price),
        })),
      })),
      consoleTariffs:
        location.ps5?.map((tariff) => ({
          type: tariff.duration,
          price: tariff.priceAlt
            ? `${tariff.price} / ${tariff.priceAlt}`
            : String(tariff.price),
        })) ?? [],
    })) ?? [];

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
        {loading && <p role="status">Загрузка каталога...</p>}
        {!loading && error && (
          <p role="alert">Не удалось загрузить каталог</p>
        )}
        {!loading && !error && locations.length === 0 && (
          <p>На сайте пока нет точек</p>
        )}
        {locations.map((location) => (
          <article className={styles.location} key={location.address}>
            <h3>{location.address}</h3>
            <div className={styles.tariffGrid}>
              <TariffCards tariffs={location.tariffs} />
              {location.consoleTariffs.length > 0 && (
                <ConsoleCard rates={location.consoleTariffs} />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Catalog;
