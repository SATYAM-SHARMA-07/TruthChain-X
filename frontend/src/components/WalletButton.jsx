import React from "react";
import { useAuth } from "../context/AuthContext";

export default function WalletButton() {
  const {
    connected,
    loading,
    wallet,
    connectWallet,
    logout,
  } = useAuth();

  const shortWallet = wallet
    ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`
    : "";

  if (connected) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <span
          style={{
            color: "#22c55e",
            fontWeight: "600",
          }}
        >
          🟢 {shortWallet}
        </span>

        <button
          onClick={logout}
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            background: "#ef4444",
            color: "white",
            fontWeight: "600",
          }}
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={connectWallet}
      disabled={loading}
      style={{
        padding: "12px 22px",
        borderRadius: "10px",
        border: "none",
        cursor: "pointer",
        background: "#3b82f6",
        color: "white",
        fontWeight: "600",
        fontSize: "15px",
      }}
    >
      {loading ? "Connecting..." : "Connect Wallet"}
    </button>
  );
}