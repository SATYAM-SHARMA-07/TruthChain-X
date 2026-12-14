import React from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function DashboardLayout({
  children,
  currentPage,
  setCurrentPage,
  title = "Dashboard",
  subtitle = "Welcome to TruthChain-X",
}) {
  return (
    <div className="app">
      <Sidebar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      <div className="main">
        <Topbar
          title={title}
          subtitle={subtitle}
        />

        <main className="content fade-up">
          {children}
        </main>
      </div>
    </div>
  );
}