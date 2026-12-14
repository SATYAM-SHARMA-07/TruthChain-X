import React from "react";

function shortHash(hash = "") {
  if (!hash) return "Pending";
  return `${hash.slice(0, 8)}...${hash.slice(-6)}`;
}

function value(num) {
  return Number(num ?? 0);
}

function Progress({ title, score, color }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <span>{title}</span>
        <strong>{value(score)}%</strong>
      </div>

      <div
        style={{
          width: "100%",
          height: 10,
          borderRadius: 50,
          background: "#1e293b",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${value(score)}%`,
            height: "100%",
            background: color,
          }}
        />
      </div>
    </div>
  );
}

export default function TrustReceipt({
  article,
  breakdown,
  txHash,
}) {
  if (!article || !breakdown) {
    return (
      <div
        style={{
          background: "#1e293b",
          padding: 30,
          borderRadius: 15,
          color: "white",
          marginTop: 30,
        }}
      >
        No verified article loaded.
      </div>
    );
  }

  return (
    <div
      style={{
        background: "#0f172a",
        color: "white",
        borderRadius: 18,
        padding: 30,
        marginTop: 30,
        border: "1px solid #1e293b",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: 20,
        }}
      >
        🛡 Trust Receipt
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2,1fr)",
          gap: 20,
          marginBottom: 30,
        }}
      >
        <div>
          <small>News ID</small>
          <h3>#{value(article.newsId)}</h3>
        </div>

        <div>
          <small>Final Trust Score</small>
          <h3>{value(breakdown.finalScore)}/100</h3>
        </div>
      </div>

      <Progress
        title="Source Reputation"
        score={breakdown.sourceReputation}
        color="#3b82f6"
      />

      <Progress
        title="Expert Consensus"
        score={breakdown.expertConsensus}
        color="#10b981"
      />

      <Progress
        title="Community Agreement"
        score={breakdown.communityAgreement}
        color="#f59e0b"
      />

      <Progress
        title="AI Confidence"
        score={breakdown.aiScore}
        color="#ef4444"
      />

      <div
        style={{
          marginTop: 30,
          paddingTop: 20,
          borderTop: "1px solid #334155",
        }}
      >
        <small>Blockchain Transaction</small>

        <h4
          style={{
            marginTop: 8,
          }}
        >
          {shortHash(txHash)}
        </h4>
      </div>
    </div>
  );
}