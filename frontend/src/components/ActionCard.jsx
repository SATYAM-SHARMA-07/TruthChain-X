import React from "react";

export default function ActionCard({
  icon,
  title,
  subtitle,
  color = "blue",
  onClick,
}) {
  return (
    <button
      className={`action-card ${color}`}
      onClick={onClick}
    >
      <div className="action-icon">
        {icon}
      </div>

      <div className="action-content">
        <h3>{title}</h3>
        <p>{subtitle}</p>
      </div>
    </button>
  );
}