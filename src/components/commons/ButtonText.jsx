// src/components/commons/ButtonText.jsx
import React from "react";
import "../../styles/commons/ButtonText.css";

const ButtonText = ({ title, onClick, className = "", disabled = false, type = "button", ariaLabel }) => {
  return (
    <button
      onClick={onClick || (() => {})}
      className={className}
      disabled={disabled}
      type={type}
      aria-label={ariaLabel}
    >
    {title}
    </button>
  );
};

export default ButtonText;
