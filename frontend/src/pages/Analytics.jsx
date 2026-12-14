import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import StatCard from "../components/StatCard";
import EmptyState from "../components/EmptyState";
import useBlockchain from "../hooks/useBlockchain";

import {
  FaShieldAlt,
  FaRobot,
  FaBroadcastTower,
  FaStar,
  FaChartLine,
} from "react-icons/fa";

export default function Analytics({
  currentPage,
  setCurrentPage,
}) {

  const {
    article,
    breakdown,
    risk,
    load,
    notice,
  } = useBlockchain();

  const [newsId, setNewsId] = useState("");

  const sourceScore = breakdown
    ? Number(breakdown.sourceReputation ?? breakdown[0] ?? 0)
    : 0;

  const expertScore = breakdown
    ? Number(breakdown.expertConsensus ?? breakdown[1] ?? 0)
    : 0;

  const communityScore = breakdown
    ? Number(breakdown.communityAgreement ?? breakdown[2] ?? 0)
    : 0;

  const aiScore = breakdown
    ? Number(breakdown.aiScore ?? breakdown[3] ?? 0)
    : 0;

  const trustScore = breakdown
    ? Number(breakdown.finalScore ?? breakdown[4] ?? 0)
    : 0;

    const propagationRisk =
  risk ?? 0;

  return (

    <DashboardLayout
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      title="Analytics Dashboard"
      subtitle="Real-time trust intelligence powered by blockchain"
    >
    <div className="card">

  <div className="section-title">

    <div>

      <h2>
        Analytics Dashboard
      </h2>

      <p className="section-subtitle">
        Retrieve trust metrics for any blockchain article.
      </p>

    </div>

    <span className="status-badge">
      📊 Analytics
    </span>

  </div>

  <div
    style={{
      display:"grid",
      gridTemplateColumns:"1fr 180px",
      gap:20,
      marginTop:30,
    }}
  >

    <div
      style={{
        position:"relative",
      }}
    >

      <span
        style={{
          position:"absolute",
          left:18,
          top:"50%",
          transform:"translateY(-50%)",
          color:"#64748b",
        }}
      >
        🔍
      </span>

      <input
        className="input"
        type="number"
        placeholder="Search News ID..."
        value={newsId}
        onChange={(e)=>setNewsId(e.target.value)}
        style={{
          paddingLeft:50,
        }}
      />

    </div>

    <button
      className="submit-btn"
      style={{
        marginTop:0,
        height:56,
      }}
      onClick={()=>load(newsId)}
    >
      Load Analytics
    </button>

  </div>

</div>
{!article && (

<div
className="card"
style={{
marginTop:30,
}}
>

<EmptyState
title="No Analytics Loaded"
subtitle="Search any blockchain article to visualize trust metrics."
/>

</div>

)}
<div
className="grid-4"
style={{
marginTop:30,
}}
>
    <StatCard
title="Trust Score"
value={`${trustScore}%`}
color="green"
progress={trustScore}
icon={<FaShieldAlt />}
/>

<StatCard
title="AI Confidence"
value={`${aiScore}%`}
color="blue"
progress={aiScore}
icon={<FaRobot />}
/>
<StatCard
  title="Propagation"
  value={`${propagationRisk}%`}
  color="red"
  progress={propagationRisk}
  icon={<FaBroadcastTower />}
/>

<StatCard
title="Reputation"
value={`${sourceScore}%`}
color="orange"
progress={sourceScore}
icon={<FaStar />}
/>
</div>

    </DashboardLayout>
  )};