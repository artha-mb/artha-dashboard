// src/components/Button.jsx
import React from "react";

const Button = ({ children, onClick, className = "", variant = "primary", type = "button" }) => {
  // Map variant prop to CSS class defined in index.css
  const variantClass = {
    primary: "btn-primary",
    secondary: "btn-secondary",
    success: "btn-success",
    danger: "btn-danger",
    link: "btn-link",
  }[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
