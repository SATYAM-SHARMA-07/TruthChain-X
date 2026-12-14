import React from "react";
import DashboardLayout from "../components/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import useBlockchain from "../hooks/useBlockchain";

export default function Dashboard({
  currentPage,
  setCurrentPage,
}) {
  const { wallet, role } = useAuth();

  const {
    article,
    breakdown,
    risk,
    notice,
    busy,
    txHash,
  } = useBlockchain();

  const shortWallet = wallet
    ? `${wallet.slice(0, 6)}...${wallet.slice(-4)}`
    : "Not Connected";

  const trustScore = breakdown
    ? Number(breakdown.finalScore ?? breakdown[4] ?? 0)
    : 0;

  const aiScore = breakdown
    ? Number(breakdown.aiScore ?? breakdown[3] ?? 0)
    : 0;

  const expertScore = breakdown
    ? Number(breakdown.expertConsensus ?? breakdown[1] ?? 0)
    : 0;

  const communityScore = breakdown
    ? Number(breakdown.communityAgreement ?? breakdown[2] ?? 0)
    : 0;

  return (
    <DashboardLayout
  currentPage={currentPage}
  setCurrentPage={setCurrentPage}
  title="Dashboard"
  subtitle="Monitor blockchain verified news and trust metrics."
>

      <div className="page-header">
  <div>
    <span className="page-badge">
      👋 Welcome Back
    </span>

    <h1>Publisher Dashboard</h1>

    <p>
      Monitor blockchain verified news,
      trust scores and publishing activity.
    </p>
  </div>

  <div className="header-actions">
    <button className="btn btn-light">
      Refresh
    </button>

    <button className="btn btn-primary">
      Submit News
    </button>
  </div>
</div>

      {/* Top Cards */}

      <div className="stats-grid">

  <div className="stat-card">
    <div className="stat-title">Wallet</div>

    <div className="stat-value wallet">
      {shortWallet}
    </div>

    <div className="progress">
      <div className="progress-fill blue"></div>
    </div>
  </div>

  <div className="stat-card">
    <div className="stat-title">Trust Score</div>

    <div className="stat-value green">
      {trustScore}
    </div>

    <div className="progress">
      <div
        className="progress-fill green"
        style={{ width: `${trustScore}%` }}
      ></div>
    </div>
  </div>

  <div className="stat-card">
    <div className="stat-title">AI Confidence</div>

    <div className="stat-value blue">
      {aiScore}
    </div>

    <div className="progress">
      <div
        className="progress-fill blue"
        style={{ width: `${aiScore}%` }}
      ></div>
    </div>
  </div>

  <div className="stat-card">
    <div className="stat-title">Risk</div>

    <div className="stat-value orange">
      {risk ?? 0}
    </div>

    <div className="progress">
      <div
        className="progress-fill orange"
        style={{ width: `${risk ?? 0}%` }}
      ></div>
    </div>
  </div>

</div>

      {/* Middle */}

     <div className="dashboard-row">

  <div className="dashboard-card">

    <h2>Blockchain Status</h2>

    <div className="status-pill">
      🟢 Connected
    </div>

    <div className="status-item">
      <span>Network</span>
      <strong>Ganache Local</strong>
    </div>

    <div className="status-item">
      <span>Status</span>
      <strong>{busy ? "Processing..." : "Ready"}</strong>
    </div>

    <div className="status-item">
      <span>Latest Transaction</span>

      <strong className="tx">
        {txHash
          ? `${txHash.slice(0,14)}...`
          : "No recent transaction"}
      </strong>
    </div>

  </div>

  <div className="dashboard-card">

    <h2>Quick Actions</h2>

    <div className="action-grid">

      {role==="publisher" && (
        <button className="action-btn blue">
          📰
          <span>Submit News</span>
        </button>
      )}

      <button className="action-btn green">
        📖
        <span>News Feed</span>
      </button>

      <button className="action-btn orange">
        📊
        <span>Analytics</span>
      </button>

      <button className="action-btn purple">
        👤
        <span>Profile</span>
      </button>

    </div>

  </div>

</div>

      {/* News */}

      <div className="dashboard-card">

    <div className="table-header">
        <h2>Latest News Record</h2>

        <button className="view-all">
            View All →
        </button>
    </div>

    <table className="news-table">

        <thead>
            <tr>
                <th>ID</th>
                <th>Publisher</th>
                <th>Verified</th>
                <th>Score</th>
            </tr>
        </thead>

        <tbody>

            <tr>

                <td>
                    {article
                        ? Number(article.newsId ?? article[0])
                        : "-"}
                </td>

                <td>

                    {article
                        ? article.publisher ?? article[2]
                        : "-"}

                </td>

                <td>

                    {article
                        ? (
                            article.verified ?? article[5]
                        )
                            ? (
                                <span className="badge success">
                                    Verified
                                </span>
                            )
                            : (
                                <span className="badge warning">
                                    Pending
                                </span>
                            )
                        : (
                            <span className="badge warning">
                                Pending
                            </span>
                        )}

                </td>

                <td>

                    <strong>
                        {trustScore}
                    </strong>

                </td>

            </tr>

        </tbody>

    </table>

</div>

      {/* Bottom */}

      <div className="section grid-3">

        <div className="card">

          <h3>Expert Consensus</h3>

          <div className="stat-value stat-blue">
            {expertScore}
          </div>

        </div>

        <div className="card">

          <h3>Community Agreement</h3>

          <div className="stat-value stat-green">
            {communityScore}
          </div>

        </div>

        <div className="card">

          <h3>Role</h3>

          <div className="stat-value stat-orange">
            {role.toUpperCase()}
          </div>

        </div>

      </div>

      <div className="section card">

        <h2>System Notice</h2>

        <br />

        <p>{notice}</p>

      </div>

    </DashboardLayout>
  );
}