import React from "react";
import "./style.css";

const ProgressBar = ({ progress }) => {
  const getColor = () => {
    if (progress < 40) return "red";
    if (progress < 80) return "orange";
    return "green";
  };
  return (
    <div
      className="progress-container"
      role="progressbar"
      aria-valuemax={100}
      aria-valuemin={0}
      aria-valuenow={progress}
    >
      <div
        className="progress-fill"
        id="testBgColor"
        style={{
          width: `${progress}%`,
          backgroundColor: getColor(),
        }}
      ></div>

      {progress > 0 ? (
        <span className="progress-text">{progress} %</span>
      ) : (
        <span className="progress-empty-text">{progress} %</span>
      )}
    </div>
  );
};

export default ProgressBar;
