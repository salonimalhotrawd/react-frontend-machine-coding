import React from "react";
import "./style.css";

const List = ({ data, onCheckbox, onEdit, onDelete }) => {
  const { id, item, checked } = data;
  return (
    <div className="list-items">
      <div className="left-section">
        <input type="checkbox" checked={checked} onChange={() => onCheckbox(id)} />
        <span className={checked ? 'checked-item' : null }>{item}</span>
      </div>

      <div className="right-section">
        <button
          type="button"
          className="edit-btn"
          title="Edit"
          onClick={() => onEdit(data)}
        >
          ✏️
        </button>
        <button
          type="button"
          className="delete-btn"
          title="Delete"
          onClick={() => onDelete(id)}
        >
          🗑️
        </button>
      </div>
    </div>
  );
};

export default List;
