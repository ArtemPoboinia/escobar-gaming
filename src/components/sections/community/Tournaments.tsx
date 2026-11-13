import styles from "../Section.module.css";

function Tournaments() {
  return (
    <section
      className={styles.section}
      id="tournaments"
      aria-labelledby="tournaments-title"
    >
      <h2 className={styles.title} id="tournaments-title">
        Турниры
      </h2>
    </section>
  );
}

export default Tournaments;
