import CardMotion from "./cardMotion";
import styles from "./courseCard.module.css";

const CourseCard = () => (
  <CardMotion>
    <div className={styles.stage}>
      <div className={styles.tilt}>
        <div className={styles.card}>
          <span className={styles.edge} />
          <span className={styles.edge} />
          <span className={styles.edge} />
          <span className={styles.edge} />
          <span className={styles.edge} />
          <span className={styles.edge} />
          <span className={styles.edge} />
          <span className={styles.edge} />
          <div className={styles.face}>
            <div className={styles.print}>
              <span className={styles.brush} role="img" aria-label="Pinceau" />
              <p className={styles.lead}>
                <span className={styles.sparkles} aria-hidden="true" />
                NOUVEAU
              </p>
              <p className={styles.title}>
                Cours de peinture <span className={styles.tail}>à l’unité</span>
              </p>
              <p className={styles.detail}>
                3H (10 CHF/H)
                <br />
                Durée limitée !
              </p>
              <span
                className={styles.mark}
                role="img"
                aria-label="Alain Arlettaz"
              />
              <p className={styles.price}>
                <s className={styles.was}>59 CHF</s> 30 CHF
              </p>
            </div>
            <span className={styles.light} />
          </div>
        </div>
      </div>
    </div>
  </CardMotion>
);

export default CourseCard;
