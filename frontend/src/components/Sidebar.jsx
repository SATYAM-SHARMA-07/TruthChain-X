import React from "react";
import {
  FaHome,
  FaNewspaper,
  FaUpload,
  FaCheckCircle,
  FaChartLine,
  FaUser,
  FaCog,
  FaShieldAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";

const menu = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: FaHome,
  },
  {
    id: "feed",
    title: "News Feed",
    icon: FaNewspaper,
  },
  {
    id: "submit",
    title: "Submit News",
    icon: FaUpload,
  },
  {
    id: "verification",
    title: "Verification",
    icon: FaCheckCircle,
  },
  {
    id: "analytics",
    title: "Analytics",
    icon: FaChartLine,
  },
  {
    id: "profile",
    title: "Profile",
    icon: FaUser,
  },
  {
    id: "settings",
    title: "Settings",
    icon: FaCog,
  },
];

export default function Sidebar({
  currentPage,
  setCurrentPage,
}) {
  const { wallet, role, logout } = useAuth();

  const shortWallet = wallet
    ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`
    : "Not Connected";

  return (
    <aside className="sidebar">

      <div>

        <div className="sidebar-logo">

          <div className="logo-circle">

            <FaShieldAlt />

          </div>

          <div>

            <h2>TruthChain-X</h2>

            <p>Blockchain Verification</p>

          </div>

        </div>

        <nav className="sidebar-nav">

          {menu.map((item) => {

            const Icon = item.icon;

            return (

              <button
                key={item.id}
                className={`sidebar-item ${
                  currentPage === item.id
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setCurrentPage(item.id)
                }
              >

                <Icon size={18} />

                <span>{item.title}</span>

              </button>

            );

          })}

        </nav>

      </div>

      <div className="sidebar-footer">

        <div className="wallet-box">

          <small>Connected Wallet</small>

          <h4>{shortWallet}</h4>

          <span className="role-pill">

            {role.toUpperCase()}

          </span>

        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Disconnect
        </button>

      </div>

    </aside>
  );
}