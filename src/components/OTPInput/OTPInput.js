import React, { useState, useRef, useEffect } from "react";
import "./style.css";

const OTP_DIGIT_COUNT = 5;

const OTPInput = () => {
  const [inputArr, setInputArr] = useState(new Array(OTP_DIGIT_COUNT).fill(""));

  const refArr = useRef([]);

  useEffect(() => {
    refArr.current[0]?.focus();
  }, []);

  const handleInputChange = (value, index) => {
    if (isNaN(value)) return;

    const newValue = value.trim();
    setInputArr((prev) => {
      const newArr = [...prev];
      newArr[index] = newValue.slice(-1);
      return newArr;
    });

    newValue && refArr.current[index + 1]?.focus();
  };

  const handleKeyDown = (e, index) => {
    if (!e.target.value && e.key === "Backspace") {
      refArr.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();

    // const pastedContent = e.clipboardData.getData("text");
    // const replacedContent = pastedContent.replace(/\D/g, "");
    // const slicedContent = replacedContent.slice(0, OTP_DIGIT_COUNT);

    const pastedContent = e.clipboard
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_DIGIT_COUNT);

    if (pastedContent.length === 0) return;

    const newArr = [...inputArr];

    for (let index = 0; index < pastedContent.length; index++) {
      newArr[index] = pastedContent[index];
    }
    setInputArr(newArr);

    const nextFocusIndex = Math.min(pastedContent.length, OTP_DIGIT_COUNT - 1);
    refArr.current[nextFocusIndex]?.focus();
  };

  return (
    <div className="container" onPaste={handlePaste}>
      <h1>OTP Input</h1>
      {inputArr?.map((digit, index) => (
        <input
          key={index}
          className="otp-input"
          type="text"
          value={digit}
          ref={(input) => (refArr.current[index] = input)}
          onChange={(e) => handleInputChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
        />
      ))}
    </div>
  );
};

export default OTPInput;
