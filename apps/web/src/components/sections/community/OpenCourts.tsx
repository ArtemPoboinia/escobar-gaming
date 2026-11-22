import styles from "../Section.module.css";
import OpenCourtsMap from "./OpenCourtsMap";

function OpenCourts() {
  return (
    <section
      className={styles.section}
      id="open-courts"
      aria-labelledby="open-courts-title"
    >
      <h2 className={styles.title} id="open-courts-title">
        Наши площадки
      </h2>
      <OpenCourtsMap />
    </section>
  );
}

export default OpenCourts;
