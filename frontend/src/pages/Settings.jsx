import React from "react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";

export default function Settings({
  currentPage,
  setCurrentPage,
}) {
  const { wallet, role, logout } = useAuth();

  const shortWallet = wallet
    ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`
    : "Not Connected";

  return (
    <DashboardLayout
  currentPage={currentPage}
  setCurrentPage={setCurrentPage}
>
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your TruthChain-X preferences.</p>
      </div>

      <div className="grid-2">

        <div className="card">

          <h2>Account</h2>

          <table
            className="table"
            style={{ marginTop: 20 }}
          >
            <tbody>

              <tr>
                <th>Wallet</th>
                <td>{shortWallet}</td>
              </tr>

              <tr>
                <th>Role</th>
                <td>{role.toUpperCase()}</td>
              </tr>

              <tr>
                <th>Network</th>
                <td>Hardhat Localhost</td>
              </tr>

              <tr>
                <th>Version</th>
                <td>TruthChain-X v2.0</td>
              </tr>

            </tbody>
          </table>

        </div>

        <div className="card">

          <h2>Application</h2>

          <div style={{ marginTop: 20 }}>

            <label className="label">
              Theme
            </label>

            <select className="input">
              <option>Dark</option>
              <option disabled>Light (Coming Soon)</option>
            </select>

            <br />
            <br />

            <label className="label">
              Notifications
            </label>

            <select className="input">
              <option>Enabled</option>
              <option>Disabled</option>
            </select>

            <br />
            <br />

            <label className="label">
              Language
            </label>

            <select className="input">
              <option>English</option>
            </select>

          </div>

        </div>

      </div>

      <div
        className="section card"
      >

        <h2>Blockchain Information</h2>

        <table
          className="table"
          style={{ marginTop: 20 }}
        >
          <tbody>

            <tr>
              <th>Chain</th>
              <td>Hardhat</td>
            </tr>

            <tr>
              <th>Wallet Status</th>
              <td>
                <span className="badge badge-success">
                  Connected
                </span>
              </td>
            </tr>

            <tr>
              <th>Smart Contract</th>
              <td>TruthChain.sol</td>
            </tr>

            <tr>
              <th>Authentication</th>
              <td>MetaMask</td>
            </tr>

          </tbody>
        </table>

      </div>

      <div
        className="section card"
      >

        <h2>Security</h2>

        <div
          style={{
            display: "flex",
            gap: 15,
            marginTop: 25,
            flexWrap: "wrap",
          }}
        >

          <button
            className="btn btn-primary"
          >
            Refresh Wallet
          </button>

          <button
            className="btn btn-warning"
          >
            Refresh Role
          </button>

          <button
            className="btn btn-danger"
            onClick={logout}
          >
            Disconnect Wallet
          </button>

        </div>

      </div>

      <div
        className="section card"
      >

        <h2>About</h2>

        <p style={{ marginTop: 20 }}>
          TruthChain-X is a blockchain-powered fake news
          verification platform that combines publisher
          reputation, expert reviews, community voting,
          and AI confidence scoring to produce transparent
          trust scores for digital news.
        </p>

      </div>

    </DashboardLayout>
  );
}