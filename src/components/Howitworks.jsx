import styles from "../styling/Howitworks.module.css";

const Howitworks = ({ selectedTabData }) => {
  if (!selectedTabData) {
    return null;
  }

  const { howItWorks, steps, cta, ctaText } = selectedTabData;

  return (
    <>
      <div className={`${styles.outerContainer} ${styles.desktopOnly}`}>
        <div className={styles.howitworks}>
          <div className={styles.headingBlock}>
            <h3 className={styles.work}>{howItWorks.title}</h3>
            <p className={styles.subHeading}>{howItWorks.description}</p>
          </div>
          <div className={styles.contact}>
            <p className={styles.tutor}>{ctaText}</p>
            <button className={styles.btn}>{cta}</button>
          </div>
        </div>
        <div className={styles.instructions}>
          {steps.map((step, index) => (
            <div key={index} className={styles.instructInner}>
              <span className={styles.ins}></span>
              <span>
                <p className={styles.tap}>{step.title}</p>
                <p className={styles.share}>{step.description}</p>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.mobileOnly}>
        <div className={styles.headingBlock}>
          <h3 className={styles.work}>{howItWorks.title}</h3>
          <p className={styles.subHeading}>{howItWorks.description}</p>
        </div>

        <div className={styles.instructions}>
          {steps.map((step, index) => (
            <div key={index} className={styles.instructInner}>
              <span className={styles.ins}></span>
              <span>
                <p className={styles.tap}>{step.title}</p>
                <p className={styles.share}>{step.description}</p>
              </span>
            </div>
          ))}
        </div>
        <div className={styles.contact}>
          <p className={styles.tutor}>{ctaText}</p>
          <button className={styles.btn}>{cta}</button>
        </div>
      </div>
    </>
  );
};

export default Howitworks;
