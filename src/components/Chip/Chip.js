import React from "react";
import "./style.css";

const Chip = ({ data, onDelete }) => {
    const {id, value} = data;
    return (
        <div className="chip">
            <span>{value}</span>
            <button type="button" onClick={() => onDelete(id)}>✕</button>
        </div>
    );
};

export default Chip;