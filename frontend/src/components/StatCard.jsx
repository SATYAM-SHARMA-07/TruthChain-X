import React from "react";

export default function StatCard({
  title,
  value,
  color = "blue",
  progress = 0,
  icon,
}) {
  return (
    <div className="stat-card hover-lift">

      <div className="stat-top">

        <div>

          <h4>{title}</h4>

          <h2 className={`text-${color}`}>
            {value}
          </h2>

        </div>

        <div className={`icon-box ${color}`}>
          {icon}
        </div>

      </div>

      <div className="progress">

        <div
          className={`progress-fill ${color}`}
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>
  );
}