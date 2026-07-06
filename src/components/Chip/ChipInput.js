import React, { useState } from "react";
import { toast } from "react-toastify";
import "./style.css";
import Chip from "./Chip";

const ChipInput = () => {
  const [chipValue, setChipValue] = useState("");
  const [chipData, setChipData] = useState([]);

  const handleKeyDownEvent = (e) => {
    if (e.code === "Enter") {
      const trimmedChipValue = chipValue.trim();

      if (!trimmedChipValue) {
        toast.error("Empty Value is not allowed ");
        return;
      }

      const isExist = chipData.some(
        (chip) =>
          chip.value.trim().toLowerCase() === trimmedChipValue.toLowerCase(),
      );

      if (isExist) {
        toast.warning("Value already Exist");
        return;
      }

      const newChip = {
        id: crypto.randomUUID(),
        value: trimmedChipValue,
      };
      setChipData((prevChips) => [...prevChips, newChip]);
      setChipValue("");
    }
  };

  const handleDelete = (chipId) => {
    setChipData((prevChips) => prevChips.filter((chip) => chip.id !== chipId));
  };

  return (
    <div className="chip-input-section">
      <h2>Chips Input</h2>

      <div className="chip-container">
        {chipData?.map((chip, index) => (
          <Chip key={chip.id} data={chip} onDelete={handleDelete} />
        ))}

        <input
          type="text"
          placeholder="Type a chip and press Enter"
          className="chip-input"
          value={chipValue}
          onChange={(e) => setChipValue(e.target.value)}
          onKeyDown={(e) => handleKeyDownEvent(e)}
        />
      </div>
    </div>
  );
};

export default ChipInput;
