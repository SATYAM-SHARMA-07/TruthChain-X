import React from "react";
import { FaNewspaper } from "react-icons/fa";

export default function EmptyState({
  title,
  subtitle,
  button,
  onClick,
}) {
  return (
    <div className="empty-state">

      <FaNewspaper size={60} />

      <h2>{title}</h2>

      <p>{subtitle}</p>

      {button && (
        <button
          className="btn btn-primary"
          onClick={onClick}
        >
          {button}
        </button>
      )}

    </div>
  );
}