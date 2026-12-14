import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import StatCard from "../components/StatCard";
import EmptyState from "../components/EmptyState";
import useBlockchain from "../hooks/useBlockchain";
import { useAuth } from "../context/AuthContext";

import {
  FaShieldAlt,
  FaRobot,
  FaUserCheck,
  FaUsers,
  FaCheckCircle,
  FaTimesCircle,
  FaExternalLinkAlt,
} from "react-icons/fa";

export default function Verification({ currentPage, setCurrentPage }) {
  const { role } = useAuth();

  const { article, breakdown, load, act, busy, notice, txHash } =
    useBlockchain();

  const [newsId, setNewsId] = useState("");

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

  const isExpert = role === "expert" || role === "admin";

  return (
    <DashboardLayout
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      title="Verification Center"
      subtitle="Review and verify blockchain news"
    >
      <div className="card">
        <div className="section-title">
          <div>
            <h2>Verification Dashboard</h2>
            <p className="section-subtitle">
  Retrieve and validate news records stored securely on the blockchain.
</p>
          </div>

          <span
  className="status-badge"
  style={{
    display: "flex",
    alignItems: "center",
    gap: 8,
  }}
>
  🛡 {role.toUpperCase()}
</span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 180px",
            gap: 20,
            marginTop: 30,
          }}
        >
          <div style={{ position: "relative" }}>
  <span
    style={{
      position: "absolute",
      left: 18,
      top: "50%",
      transform: "translateY(-50%)",
      color: "#64748b",
      fontSize: 18,
      pointerEvents: "none",
    }}
  >
    🔍
  </span>

  <input
    className="input"
    type="number"
    placeholder="Search article by News ID..."
    value={newsId}
    onChange={(e) => setNewsId(e.target.value)}
    style={{
      paddingLeft: 52,
    }}
  />
</div>

          <button
            className="submit-btn"
            style={{ marginTop: 0, height: 56 }}
            onClick={() => load(newsId)}
            disabled={busy || !newsId}
          >
            {busy ? "Loading..." : "Load Article"}
          </button>
        </div>

        {notice && (
          <div
  style={{
    marginTop: 24,
    padding: "16px 18px",
    borderRadius: 14,
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    display: "flex",
    alignItems: "center",
    gap: 12,
    color: "#475569",
    fontWeight: 500,
  }}
>
  ℹ️ {notice}
</div>
        )}

        {txHash && (
          <div
            style={{
              marginTop: 12,
              fontSize: 13,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span>Tx:</span>
            <code style={{ wordBreak: "break-all" }}>{txHash}</code>
          </div>
        )}
      </div>

      {!article && (
        <div className="card" style={{ marginTop: 30 }}>
          <EmptyState
            title="No Article Loaded"
            subtitle="Enter a News ID above to retrieve blockchain data."
          />
        </div>
      )}

      {article && (
        <>
          <div className="grid-4" style={{ marginTop: 30 }}>
            <StatCard
              title="Trust Score"
              value={`${trustScore}%`}
              color="green"
              progress={trustScore}
              icon={<FaShieldAlt />}
            />

            <StatCard
              title="AI Score"
              value={`${aiScore}%`}
              color="blue"
              progress={aiScore}
              icon={<FaRobot />}
            />

            <StatCard
              title="Expert"
              value={`${expertScore}%`}
              color="orange"
              progress={expertScore}
              icon={<FaUserCheck />}
            />

            <StatCard
              title="Community"
              value={`${communityScore}%`}
              color="green"
              progress={communityScore}
              icon={<FaUsers />}
            />
          </div>

<div className="card" style={{ marginTop: 30 }}>

  <div className="section-title">

    <div>
      <h2>📰 Article Details</h2>

      <p className="section-subtitle">
        Information retrieved directly from the blockchain.
      </p>
    </div>

    <span
      className="status-badge"
      style={{
        background:
          (article.verified ?? article[5])
            ? "#dcfce7"
            : "#fef3c7",
        color:
          (article.verified ?? article[5])
            ? "#16a34a"
            : "#d97706",
      }}
    >
      {(article.verified ?? article[5])
        ? "Verified"
        : "Pending"}
    </span>

  </div>

  <div
    style={{
      marginTop: 28,
      padding: 26,
      borderRadius: 18,
      background: "#f8fafc",
      border: "1px solid #e2e8f0",
    }}
  >

    <h3
      style={{
        fontSize: 28,
        marginBottom: 15,
      }}
    >
      {article.title ?? "Untitled Article"}
    </h3>

    <p
      style={{
        color: "#64748b",
        lineHeight: 1.8,
      }}
    >
      {article.description ??
        article.content ??
        "No description available."}
    </p>

  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(220px,1fr))",
      gap: 18,
      marginTop: 30,
    }}
  >

    <div className="mini-stat">
      <small>👤 Publisher</small>
      <strong>
        {article.publisher ??
          article.source ??
          "Unknown"}
      </strong>
    </div>

    <div className="mini-stat">
      <small>✍ Author</small>
      <strong>
        {article.author ?? "Unknown"}
      </strong>
    </div>

    <div className="mini-stat">
      <small>📂 Category</small>
      <strong>
        {article.category ?? "General"}
      </strong>
    </div>

    <div className="mini-stat">
      <small>🕒 Submitted</small>
      <strong>
        {article.timestamp
          ? new Date(
              Number(article.timestamp) * 1000
            ).toLocaleString()
          : "N/A"}
      </strong>
    </div>

  </div>

  <div
    style={{
      marginTop: 24,
      padding: 20,
      borderRadius: 16,
      background: "#eef6ff",
      border: "1px solid #bfdbfe",
    }}
  >

    <div
      style={{
        fontSize: 13,
        color: "#64748b",
        marginBottom: 10,
      }}
    >
      🔗 IPFS HASH
    </div>

    <code
      style={{
        fontSize: 14,
        wordBreak: "break-all",
      }}
    >
      {article.ipfsHash ??
        article[1] ??
        "Not Available"}
    </code>

  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(4,1fr)",
      gap: 16,
      marginTop: 28,
    }}
  >

    <div className="mini-stat">
      <small>🛡 Trust</small>
      <strong>{trustScore}%</strong>
    </div>

    <div className="mini-stat">
      <small>🤖 AI</small>
      <strong>{aiScore}%</strong>
    </div>

    <div className="mini-stat">
      <small>👨‍⚖ Expert</small>
      <strong>{expertScore}%</strong>
    </div>

    <div className="mini-stat">
      <small>👥 Community</small>
      <strong>{communityScore}%</strong>
    </div>

  </div>

  {article.url && (

    <a
      href={article.url}
      target="_blank"
      rel="noopener noreferrer"
      className="submit-btn"
      style={{
        marginTop: 28,
        width: "fit-content",
        textDecoration: "none",
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "14px 24px",
      }}
    >
      <FaExternalLinkAlt />

      View Original Source

    </a>

  )}

</div>        
          <div className="card" style={{ marginTop: 30 }}>
            <h2>Cast Your Verification</h2>
            <p className="section-subtitle" style={{ marginTop: 8 }}>
              {isExpert
                ? "As an expert, your vote carries additional weight."
                : "Help the community verify this article."}
            </p>

            <div
              style={{
                display: "flex",
                gap: 16,
                marginTop: 25,
              }}
            >
              <button
                className="submit-btn"
                style={{
                  marginTop: 0,
                  background: "var(--green, #16a34a)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
                onClick={() => act("verify", newsId, true)}
                disabled={busy}
              >
                <FaCheckCircle /> Confirm as True
              </button>

              <button
                className="submit-btn"
                style={{
                  marginTop: 0,
                  background: "var(--red, #dc2626)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                }}
                onClick={() => act("verify", newsId, false)}
                disabled={busy}
              >
                <FaTimesCircle /> Flag as False
              </button>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}