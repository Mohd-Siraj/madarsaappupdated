import styles from "../styling/Header.module.css";

const Header = ({ selectedTab, onTabChange }) => {
  const tabs = ["Parents", "Kids", "Students", "Professionals", "Tutors"];

  const handleTabClick = (tab) => {
    // Convert tab name to lowercase key for data lookup
    const tabKey = tab.toLowerCase();
    onTabChange(tabKey);
  };

  return (
    <div className={styles.container}>
      {tabs.map((tab) => (
        <a
          key={tab}
          href="#"
          className={`${styles.tab} ${
            selectedTab === tab.toLowerCase() ? styles["tab-active"] : ""
          }`}
          onClick={() => handleTabClick(tab)}
        >
          {tab}
        </a>
      ))}
    </div>
  );
};

export default Header;
