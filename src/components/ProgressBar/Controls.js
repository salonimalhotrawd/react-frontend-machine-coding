import React from "react";
import "./style.css";

const Controls = ({ onIncrease, onDecrease, progress }) => {
  return (
    <div className="controls">
      <button onClick={onDecrease} disabled={progress === 0}>
        -10%
      </button>
      <button onClick={onIncrease} disabled={progress === 100}>
        +10%
      </button>
    </div>
  );
};

export default Controls;
