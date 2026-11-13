import styles from "../Section.module.css";

function News() {
  return (
    <section className={styles.section} id="news" aria-labelledby="news-title">
      <h2 className={styles.title} id="news-title">
        Новости
      </h2>
    </section>
  );
}

export default News;
