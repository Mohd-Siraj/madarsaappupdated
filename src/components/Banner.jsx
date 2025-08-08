import styles from "../styling/Banner.module.css";

const Banner = ({ data, selectedTab, onTabChange }) => {
  const currentData = data[selectedTab] || data.parents;

  return (
    <div className={styles.outerContainer}>
      <h2 className={styles.title}>{currentData.title}</h2>
      <div
        className={styles.imageContainer}
        style={{ backgroundImage: "url('/images/bgframe.png')" }}
      >
        {currentData.banner?.images?.map((image, index) => (
          <div key={index} className={styles.images}>
            <img
              className={styles.imageResize}
              src={image}
              alt={`${currentData.title} image`}
            />
          </div>
        ))}
      </div>
      <div className={styles.footer}>
        <p className={styles.textLower}>{currentData.banner?.tagline}</p>
        <p>&rarr;</p>
      </div>
    </div>
  );
};

export default Banner;
