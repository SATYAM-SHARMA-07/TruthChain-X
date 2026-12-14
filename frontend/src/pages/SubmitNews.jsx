import React, { useState } from "react";
import DashboardLayout from "../components/DashboardLayout";
import useBlockchain from "../hooks/useBlockchain";

export default function SubmitNews({
  currentPage,
  setCurrentPage,
}) {
  const { submit, busy, notice } = useBlockchain();

  const [form, setForm] = useState({
    article: "",
    category: "Politics",
    metadata: "",
    headline: "",
    source: "",
    summary: "",
  });

  const categories = [
    "Politics",
    "Technology",
    "Business",
    "Health",
    "Sports",
    "Education",
    "Entertainment",
    "Science",
    "World",
    "Other",
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await submit(form);
  };

  const checklist = [
    {
      label: "Headline Added",
      done: form.headline.trim() !== "",
    },
    {
      label: "Article Summary",
      done: form.summary.trim() !== "",
    },
    {
      label: "Category Selected",
      done: form.category !== "",
    },
    {
      label: "IPFS Hash",
      done: form.article.trim() !== "",
    },
    {
      label: "Metadata URI",
      done: form.metadata.trim() !== "",
    },
  ];

  return (
    <DashboardLayout
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
    >
      <div className="page-header">
        <h1>Submit News</h1>
        <p>Publish verified news articles to the blockchain.</p>
      </div>

      <div className="card">

        <div className="section-title">
          <div>
            <h2>Publish Article</h2>
            <p className="section-subtitle">
              Store immutable news records secured by blockchain technology.
            </p>
          </div>

          <span className="status-badge">
            Publisher
          </span>
        </div>

        <form onSubmit={handleSubmit}>

          {/* ---------------- ARTICLE ---------------- */}

          <div className="form-grid">

            <div className="span-2">
              <label className="label">
                Headline
              </label>

              <input
                className="input"
                name="headline"
                placeholder="Enter news headline"
                value={form.headline}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="label">
                Category
              </label>

              <select
                className="input"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {categories.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label">
                Source URL
              </label>

              <input
                className="input"
                name="source"
                placeholder="https://..."
                value={form.source}
                onChange={handleChange}
              />
            </div>

            <div className="span-2">
              <label className="label">
                Article Summary
              </label>

              <textarea
                className="textarea"
                rows={7}
                name="summary"
                placeholder="Write a short description of the article..."
                value={form.summary}
                onChange={handleChange}
              />
            </div>

          </div>

          {/* ---------------- BLOCKCHAIN ---------------- */}

          <div className="sub-card">

            <h3 style={{ marginBottom: 25 }}>
              Blockchain Information
            </h3>

            <div style={{ marginBottom: 25 }}>
              <label className="label">
                IPFS Hash
              </label>

              <input
                className="input"
                type="text"
                name="article"
                placeholder="bafybeig..."
                value={form.article}
                onChange={handleChange}
                required
              />
            </div>

            <div style={{ marginBottom: 25 }}>
              <label className="label">
                Metadata URI
              </label>

              <input
                className="input"
                type="text"
                name="metadata"
                placeholder="ipfs://metadata.json"
                value={form.metadata}
                onChange={handleChange}
                required
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 20,
                marginTop: 20,
              }}
            >
              <div className="mini-stat">
                <small>Network</small>
                <strong>Ganache</strong>
              </div>

              <div className="mini-stat">
                <small>Estimated Gas</small>
                <strong>~0.0008 ETH</strong>
              </div>

              <div className="mini-stat">
                <small>Status</small>
                <strong>
                  {busy ? "Submitting..." : "Ready"}
                </strong>
              </div>
            </div>

          </div>

          <button
            type="submit"
            className="submit-btn"
            disabled={busy}
          >
            {busy
              ? "Submitting to Blockchain..."
              : "Publish to Blockchain"}
          </button>

        </form>

      </div>

      {/* ---------------- CHECKLIST ---------------- */}

      <div
        className="card"
        style={{ marginTop: 30 }}
      >
        <h2>Publishing Checklist</h2>

        <div
          style={{
            marginTop: 25,
            display: "grid",
            gap: 15,
          }}
        >
          {checklist.map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 18px",
                borderRadius: 12,
                background: "#f8fafc",
                border: "1px solid #e5e7eb",
              }}
            >
              <span>{item.label}</span>

              <span
                style={{
                  color: item.done
                    ? "#16a34a"
                    : "#f59e0b",
                  fontWeight: 600,
                }}
              >
                {item.done ? "✓ Complete" : "Pending"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ---------------- STATUS ---------------- */}

      <div
        className="card"
        style={{ marginTop: 30 }}
      >
        <h2>Transaction Status</h2>

        <p
          style={{
            marginTop: 20,
            color: "#64748b",
            lineHeight: 1.8,
          }}
        >
          {notice}
        </p>
      </div>

    </DashboardLayout>
  );
}