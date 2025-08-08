import { useState } from "react";
import Header from "./components/Header";
import "./App.css";
import Banner from "./components/Banner";
import Howitworks from "./components/Howitworks";
import { tabsData } from "./data";

function App() {
  const [selectedTab, setSelectedTab] = useState("parents");

  const handleTabChange = (tabKey) => {
    setSelectedTab(tabKey);
  };

  return (
    <>
      <Header selectedTab={selectedTab} onTabChange={handleTabChange} />
      <Banner
        data={tabsData}
        onTabChange={handleTabChange}
        selectedTab={selectedTab}
      />
      <Howitworks selectedTabData={tabsData[selectedTab]} />
    </>
  );
}

export default App;
