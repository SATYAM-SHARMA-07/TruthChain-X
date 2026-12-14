import React, { createContext, useContext, useState } from "react";
import { connectContract, getUserRole } from "../services/contract";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [wallet, setWallet] = useState("");
  const [contract, setContract] = useState(null);
  const [role, setRole] = useState("guest");
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);

  const connectWallet = async () => {
    try {
      setLoading(true);

      // Connect to MetaMask + Contract
      const session = await connectContract();

      // Check current role
      let detectedRole = await getUserRole(
        session.contract,
        session.address
      );

      console.log("Current Role:", detectedRole);

      // First time user? Automatically register as Publisher
      if (detectedRole === "guest") {
        console.log("Registering as Publisher...");

        const tx = await session.contract.registerPublisher();
        await tx.wait();

        console.log("Registration Successful!");

        // Read role again after registration
        detectedRole = await getUserRole(
          session.contract,
          session.address
        );

        console.log("New Role:", detectedRole);
      }

      setWallet(session.address);
      setContract(session.contract);
      setRole(detectedRole);
      setConnected(true);

      return detectedRole;
    } catch (err) {
      console.error("Wallet Error:", err);
      alert(err.reason || err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setWallet("");
    setContract(null);
    setRole("guest");
    setConnected(false);
  };

  return (
    <AuthContext.Provider
      value={{
        wallet,
        contract,
        role,
        loading,
        connected,
        connectWallet,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}