import React from "react";
import {
  FaBell,
  FaWallet,
  FaCircle,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

export default function Topbar({
  title,
  subtitle,
}) {
  const { wallet } = useAuth();

  const shortWallet = wallet
    ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`
    : "Not Connected";

  return (
    <header className="topbar">

      <div>

        <h1>{title}</h1>

        <p>{subtitle}</p>

      </div>

      <div className="topbar-right">

        <button className="notification-btn">

          <FaBell />

        </button>

        <div className="connection-status">

          <FaCircle className="online-dot"/>

          Connected

        </div>

        <div className="wallet-chip">

          <FaWallet />

          <span>{shortWallet}</span>

        </div>

      </div>

    </header>
  );
}