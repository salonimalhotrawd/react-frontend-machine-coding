import React, { useState } from "react";
import "./style.css";

const Tab = () => {
  const [tabInfo, setTabInfo] = useState([
    {
      id: 1,
      title: "Home",
      content: "Welcome to Home",
    },
    {
      id: 2,
      title: "About",
      content: "About our company",
    },
    {
      id: 3,
      title: "Contact",
      content: "contact@test.com",
    },
  ]);

  //   const [activeIndex, setActiveIndex] = useState(0);

  const [activeId, setActiveId] = useState(1);
  const activeTabContent = tabInfo?.find((tab) => tab.id === activeId)?.content;

  const handleActiveContent = (id) => {
    setActiveId(id);
  };

  return (
    <div className="tab-section">
      <div className="tab-header" role="tablist">
        {tabInfo?.map((tab, index) => (
          <button
            type="button"
            className={`tab-btn ${tab.id === activeId ? "active" : ""}`}
            key={tab.id}
            role="tab"
            aria-selected={tab.id === activeId}
            onClick={() => handleActiveContent(tab.id)}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div className="tab-content" role="tabpanel">
        {/* <p>{tabInfo?.[activeIndex]?.content}</p> */}
        <p>{activeTabContent}</p>
      </div>
    </div>
  );
};

export default Tab;
