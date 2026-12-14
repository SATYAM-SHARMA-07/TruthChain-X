import React from "react";
import { useAuth } from "../context/AuthContext";

export default function RoleSelection() {
  const { role, wallet } = useAuth();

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
          width: 700,
          background: "#1e293b",
          borderRadius: 20,
          padding: 40,
        }}
      >
        <h1
          style={{
            marginBottom: 10,
          }}
        >
          Wallet Connected
        </h1>

        <p
          style={{
            color: "#94a3b8",
            marginBottom: 35,
          }}
        >
          Your wallet is connected successfully.
        </p>

        <div
          style={{
            background: "#0f172a",
            padding: 20,
            borderRadius: 12,
            marginBottom: 30,
          }}
        >
          <strong>Wallet</strong>

          <p
            style={{
              marginTop: 10,
              wordBreak: "break-word",
            }}
          >
            {wallet}
          </p>

          <br />

          <strong>Detected Role</strong>

          <p
            style={{
              marginTop: 10,
            }}
          >
            {role.toUpperCase()}
          </p>
        </div>

        <div
          style={{
            background: "#7f1d1d",
            color: "#fecaca",
            padding: 20,
            borderRadius: 12,
          }}
        >
          <h3>No Role Assigned</h3>

          <p
            style={{
              marginTop: 10,
            }}
          >
            This wallet is not registered in the smart contract.

            <br />
            <br />

            Register the wallet using your deployment scripts or assign one of
            the following roles:

            <br />
            <br />

            • Publisher

            <br />

            • Fact Checker

            <br />

            • Expert

            <br />

            • Reader/User

            <br />
            <br />

            After assigning a role, reconnect your wallet.
          </p>
        </div>
      </div>
    </div>
  );
}