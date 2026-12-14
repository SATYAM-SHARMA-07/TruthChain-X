import React from "react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import useBlockchain from "../hooks/useBlockchain";

export default function Profile({
  currentPage,
  setCurrentPage,
}) {
  const { wallet, role } = useAuth();

  const {
    article,
    breakdown,
    txHash,
  } = useBlockchain();

  const shortWallet = wallet
    ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`
    : "Not Connected";

  const trustScore = breakdown
    ? Number(breakdown.finalScore ?? breakdown[4] ?? 0)
    : 0;

  return (
    <DashboardLayout
  currentPage={currentPage}
  setCurrentPage={setCurrentPage}
>
      <div className="page-header">
        <h1>Profile</h1>
        <p>Wallet and blockchain identity.</p>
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
                <th>Status</th>
                <td>
                  <span className="badge badge-success">
                    Connected
                  </span>
                </td>
              </tr>

            </tbody>
          </table>

        </div>

        <div className="card">

          <h2>Blockchain</h2>

          <table
            className="table"
            style={{ marginTop: 20 }}
          >
            <tbody>

              <tr>
                <th>Latest Transaction</th>
                <td
                  style={{
                    wordBreak: "break-word",
                  }}
                >
                  {txHash || "-"}
                </td>
              </tr>

              <tr>
                <th>Latest News</th>
                <td>
                  {article
                    ? Number(article.newsId ?? article[0])
                    : "-"}
                </td>
              </tr>

              <tr>
                <th>Trust Score</th>
                <td>{trustScore}</td>
              </tr>

            </tbody>
          </table>

        </div>

      </div>

      <div
        className="section grid-4"
      >

        <div className="card">
          <h3>Wallet</h3>
          <h1>1</h1>
        </div>

        <div className="card">
          <h3>Role</h3>
          <h1>{role.toUpperCase()}</h1>
        </div>

        <div className="card">
          <h3>Trust</h3>
          <h1>{trustScore}</h1>
        </div>

        <div className="card">
          <h3>Network</h3>
          <h1>Local</h1>
        </div>

      </div>

      <div
        className="section card"
      >

        <h2>Activity</h2>

        <table
          className="table"
          style={{ marginTop: 25 }}
        >
          <thead>

            <tr>
              <th>Action</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            <tr>
              <td>Wallet Connected</td>
              <td>
                <span className="badge badge-success">
                  Success
                </span>
              </td>
            </tr>

            <tr>
              <td>Role Assigned</td>
              <td>
                <span className="badge badge-success">
                  {role}
                </span>
              </td>
            </tr>

            <tr>
              <td>Blockchain Sync</td>
              <td>
                <span className="badge badge-warning">
                  Active
                </span>
              </td>
            </tr>

          </tbody>

        </table>

      </div>
    </DashboardLayout>
  );
}