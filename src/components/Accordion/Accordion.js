import React, { useState } from "react";
import "./style.css";

const Accordion = () => {
  const [content, setContent] = useState([
    {
      id: 1,
      title: "JavaScript Basics",
      content: "Learn variables, functions, and loops in JavaScript.",
    },
    {
      id: 2,
      title: "React.js Overview",
      content: "Understand components, state, and props in React.",
    },
    {
      id: 3,
      title: "Node.js",
      content: "Basics of server-side development with Node.js.",
    },
    {
      id: 4,
      title: "Full-Stack Development",
      content: "Build full-stack apps with React and Node.js.",
    },
  ]);

  const [openId, setOpenId] = useState(1);

  const handleAccordionEvent = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="accordion-section">
      <h3>Accordion 🔼🔽</h3>
      <div className="accordion-line"></div>
      {!content || content.length === 0 ? (
        <p>No Items Available</p>
      ) : (
        content?.map((item) => (
          <div className="accordion-title" key={item.id}>
            <button
              type="button"
              className="accordion-btn"
              onClick={() => handleAccordionEvent(item.id)}
            >
              {item.title}
              <span className={`arrow ${openId === item.id ? "open" : ""}`}>
                ▼
              </span>
            </button>
            {openId === item.id && (
              <div className="accordion-content">{item.content}</div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Accordion;
