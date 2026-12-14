import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { connectWallet, loading } = useAuth();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f172a",
        color: "white",
      }}
    >
      <div
        style={{
          width: 450,
          background: "#1e293b",
          borderRadius: 20,
          padding: 40,
          textAlign: "center",
          boxShadow: "0 20px 50px rgba(0,0,0,.4)",
        }}
      >
        <h1
          style={{
            fontSize: 42,
            marginBottom: 20,
          }}
        >
          TruthChain-X
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: 40,
          }}
        >
          Blockchain Powered Fake News Detection Platform
        </p>

        <button
          onClick={connectWallet}
          disabled={loading}
          style={{
            width: "100%",
            padding: "18px",
            fontSize: 18,
            border: "none",
            borderRadius: 12,
            cursor: "pointer",
            background: "#3b82f6",
            color: "white",
            fontWeight: 700,
          }}
        >
          {loading ? "Connecting..." : "Connect Wallet"}
        </button>
      </div>
    </div>
  );
}