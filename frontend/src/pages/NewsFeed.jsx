import React, { useMemo, useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import NewsCard from "../components/NewsCard";
import EmptyState from "../components/EmptyState";
import useBlockchain from "../hooks/useBlockchain";

export default function NewsFeed({
  currentPage,
  setCurrentPage,
}) {
  const {
    article,
    breakdown,
    risk,
    load,
    act,
    busy,
    notice,
  } = useBlockchain();

  const [newsId, setNewsId] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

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

  const newsList = useMemo(() => {
    if (!article) return [];

    return [
      {
        id: Number(article.newsId ?? article[0]),
        title: `News #${Number(article.newsId ?? article[0])}`,
        publisher:
          article.publisher ?? article[2],
        category: "Technology",
        verified:
          article.verified ?? article[5],
        trustScore,
      },
    ];
  }, [article, trustScore]);

  const filteredNews = newsList.filter((item) => {

    const matchesSearch =
      item.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      item.category === category;

    return (
      matchesSearch &&
      matchesCategory
    );

  });

  return (

    <DashboardLayout
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      title="News Feed"
      subtitle="Browse blockchain verified news"
    >

      {/* Header */}

      <div className="feed-header">

        <div className="search-box">

          <input
            className="input"
            placeholder="Search news..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>

        <select
          className="input"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        >
          <option>All</option>
          <option>Technology</option>
          <option>Politics</option>
          <option>Health</option>
          <option>Finance</option>
          <option>Sports</option>
        </select>

      </div>

      <div className="dashboard-row">
              {/* Left Side */}

        <div className="news-list">

          <div className="card">

            <div
              style={{
                display: "flex",
                gap: 15,
                marginBottom: 20,
              }}
            >

              <input
                className="input"
                type="number"
                value={newsId}
                onChange={(e) =>
                  setNewsId(Number(e.target.value))
                }
                placeholder="News ID"
              />

              <button
                className="btn btn-primary"
                disabled={busy}
                onClick={() => load(newsId)}
              >
                Load
              </button>

            </div>

            {filteredNews.length === 0 ? (

              <EmptyState
                title="No News Found"
                subtitle="Load a news article from the blockchain to begin verification."
                button="Load News"
                onClick={() => load(newsId)}
              />

            ) : (

              filteredNews.map((item) => (

                <NewsCard
                  key={item.id}
                  title={item.title}
                  publisher={`${item.publisher.slice(0, 8)}...`}
                  trustScore={item.trustScore}
                  verified={item.verified}
                  category={item.category}
                  onClick={() => load(item.id)}
                />

              ))

            )}

          </div>

        </div>

        {/* Right Side */}

        <div className="details-card">

          <h2>Article Details</h2>

          {!article ? (

            <EmptyState
              title="No Article Loaded"
              subtitle="Select a news article from the left panel."
            />

          ) : (

            <>
                                <div className="article-meta">

                <div className="meta-box">
                  <small>News ID</small>
                  <strong>
                    {Number(article.newsId ?? article[0])}
                  </strong>
                </div>

                <div className="meta-box">
                  <small>Status</small>

                  <strong>
                    {(article.verified ?? article[5])
                      ? "✅ Verified"
                      : "🟡 Pending"}
                  </strong>
                </div>

                <div className="meta-box">
                  <small>Publisher</small>

                  <strong>
                    {article.publisher ?? article[2]}
                  </strong>
                </div>

                <div className="meta-box">
                  <small>IPFS Hash</small>

                  <strong>
                    {article.ipfsHash ?? article[1]}
                  </strong>
                </div>

              </div>

              <div
                className="grid-3"
                style={{ marginTop: 30 }}
              >

                <div className="stat-card">
                  <h4>AI Score</h4>

                  <h2 className="text-blue">
                    {aiScore}%
                  </h2>

                  <div className="progress">
                    <div
                      className="progress-fill blue"
                      style={{
                        width: `${aiScore}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="stat-card">
                  <h4>Expert Score</h4>

                  <h2 className="text-green">
                    {expertScore}%
                  </h2>

                  <div className="progress">
                    <div
                      className="progress-fill green"
                      style={{
                        width: `${expertScore}%`,
                      }}
                    />
                  </div>
                </div>

                <div className="stat-card">
                  <h4>Community</h4>

                  <h2 className="text-orange">
                    {communityScore}%
                  </h2>

                  <div className="progress">
                    <div
                      className="progress-fill orange"
                      style={{
                        width: `${communityScore}%`,
                      }}
                    />
                  </div>
                </div>

              </div>

              <div
                className="card"
                style={{
                  marginTop: 30,
                }}
              >

                <h3>Trust Score</h3>

                <h1
                  style={{
                    marginTop: 12,
                    color: "#22c55e",
                  }}
                >
                  {trustScore}%
                </h1>

                <div className="progress">

                  <div
                    className="progress-fill green"
                    style={{
                      width: `${trustScore}%`,
                    }}
                  />

                </div>

                <p
                  style={{
                    marginTop: 15,
                    color: "#64748b",
                  }}
                >
                  Propagation Risk: <strong>{risk}</strong>
                </p>

              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(3,1fr)",
                  gap: 18,
                  marginTop: 30,
                }}
              >

                <button
                  className="btn btn-success"
                  disabled={busy}
                  onClick={() =>
                    act("vote", newsId, true)
                  }
                >
                  👍 Vote Authentic
                </button>

                <button
                  className="btn btn-danger"
                  disabled={busy}
                  onClick={() =>
                    act("vote", newsId, false)
                  }
                >
                  👎 Vote Fake
                </button>

                <button
                  className="btn btn-warning"
                  disabled={busy}
                  onClick={() =>
                    act("report", newsId)
                  }
                >
                  🚩 Report
                </button>

              </div>

              <div
                className="card"
                style={{
                  marginTop: 30,
                }}
              >

                <h3>Status</h3>

                <p
                  style={{
                    marginTop: 15,
                  }}
                >
                  {notice}
                </p>

              </div>

            </>

          )}

        </div>

      </div>

    </DashboardLayout>

  );

}
            