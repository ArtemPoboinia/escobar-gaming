import styles from "./Catalog.module.css"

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
        <article className={styles.location}>
          <h3>Пушкин, Кузьминское ш., 66Д</h3>
          <ul className={styles.prices}>
            <li>Цена1</li>
            <li>Цена2</li>
            <li>Цена3</li>
            <li>Цена4</li>
            <li>Цена5</li>
            <li>Цена6</li>
          </ul>
        </article>

        <article className={styles.location}>
          <h3>Славянка, Тер. Детскосельский, Муромская улица 2</h3>
          <ul className={styles.prices}>
            <li>Цена1</li>
            <li>Цена2</li>
            <li>Цена3</li>
            <li>Цена4</li>
            <li>Цена5</li>
            <li>Цена6</li>
          </ul>
        </article>

        <article className={styles.location}>
          <h3>Санкт-Петербургский проспект 8/9АБ</h3>
          <ul className={styles.prices}>
            <li>Цена1</li>
            <li>Цена2</li>
            <li>Цена3</li>
            <li>Цена4</li>
            <li>Цена5</li>
            <li>Цена6</li>
          </ul>
        </article>
      </div>
    </section>
  )
}

export default Catalog
