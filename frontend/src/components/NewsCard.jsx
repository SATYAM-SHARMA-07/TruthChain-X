import React from "react";

export default function NewsCard({
  title,
  publisher,
  trustScore,
  verified,
  category,
  onClick,
}) {
  return (
    <div
      className="news-card-modern"
      onClick={onClick}
    >
      <div className="news-top">

        <span
          className={
            verified
              ? "badge-success"
              : "badge-warning"
          }
        >
          {verified
            ? "Verified"
            : "Pending"}
        </span>

        <span className="category-tag">
          {category}
        </span>

      </div>

      <h2>{title}</h2>

      <p className="publisher">
        {publisher}
      </p>

      <div className="progress">
        <div
          className="progress-fill green"
          style={{
            width: `${trustScore}%`,
          }}
        />
      </div>

      <div className="news-footer">

        <span>
          Trust Score
        </span>

        <strong>
          {trustScore}%
        </strong>

      </div>

    </div>
  );
}