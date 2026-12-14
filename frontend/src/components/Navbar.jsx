import React from "react";
import { useAuth } from "../context/AuthContext";

function shortAddress(address) {
  if (!address) return "Not Connected";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

export default function Navbar() {
  const { wallet, role, logout } = useAuth();

  return (
    <header className="navbar">

      <div className="navbar-left">
        <h2>TruthChain-X</h2>
        <p>Blockchain Fake News Detection</p>
      </div>

      <div className="navbar-right">

        <div>
          <small>Role</small>
          <h4>{role.toUpperCase()}</h4>
        </div>

        <div>
          <small>Wallet</small>
          <h4>{shortAddress(wallet)}</h4>
        </div>

        <button
          className="btn btn-danger"
          onClick={logout}
        >
          Disconnect
        </button>

      </div>

    </header>
  );
}