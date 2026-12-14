import React from "react";
import { useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import RoleSelection from "./pages/RoleSelection";

import Dashboard from "./pages/Dashboard";
import NewsFeed from "./pages/NewsFeed";
import SubmitNews from "./pages/SubmitNews";
import Verification from "./pages/Verification";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

export default function App() {
  const { connected, role } = useAuth();

  const [page, setPage] = React.useState("dashboard");

  if (!connected) {
    return <Login />;
  }

  if (role === "guest") {
    return <RoleSelection />;
  }

  const renderPage = () => {
    switch (page) {
      case "dashboard":
        return <Dashboard />;

      case "feed":
        return <NewsFeed />;

      case "submit":
        return <SubmitNews />;

      case "verification":
        return <Verification />;

      case "analytics":
        return <Analytics />;

      case "profile":
        return <Profile />;

      case "settings":
        return <Settings />;

      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      {React.cloneElement(renderPage(), {
        currentPage: page,
        setCurrentPage: setPage,
      })}
    </>
  );
}