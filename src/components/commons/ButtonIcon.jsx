// src/components/commons/ButtonIcon.jsx
import React from "react";
import "../../styles/commons/ButtonIcon.css";

const ButtonIcon = ({ title, onClick, icon: Icon, className = "", size = 16, disabled = false }) => {
  return (
    <button
      title={title}
      aria-label={title}
      onClick={onClick || (() => {})}
      className={className}
      disabled={disabled}
    >
      <Icon size={size} />
    </button>
  );
};

export default ButtonIcon;
