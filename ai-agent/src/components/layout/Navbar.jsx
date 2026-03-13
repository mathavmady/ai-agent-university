import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Bell, Search } from "lucide-react";
import { useAgentContext } from "../../context/AgentContext";

export default function Navbar() {
  const location = useLocation();
  const { agents } = useAgentContext();

  const styles = {
    header: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      height: "64px",
      display: "flex",
      alignItems: "center",
      padding: "0 26px",
      gap: 18,
      zIndex: 100,

      background: "rgba(10,14,25,0.85)",
      backdropFilter: "blur(16px)",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
      boxShadow: "0 4px 30px rgba(0,0,0,0.35)",
    },

    logoContainer: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      textDecoration: "none",
    },

    logoImage: {
      width: 34,
      height: 34,
      objectFit: "contain",
      borderRadius: 6,
    },

    logoText: {
      fontWeight: 800,
      fontSize: 18,
      letterSpacing: "-0.02em",
      color: "#e6edf3",
    },

    gradient: {
      background: "linear-gradient(90deg,#63b3ed,#7f9cf5)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },

    searchWrapper: {
      flex: 1,
      maxWidth: 420,
      position: "relative",
    },

    searchInput: {
      width: "100%",
      padding: "9px 14px 9px 36px",
      borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.06)",
      background: "rgba(255,255,255,0.03)",
      color: "#c9d1d9",
      fontSize: 13.5,
      outline: "none",
      transition: "all .2s ease",
    },

    searchIcon: {
      position: "absolute",
      left: 12,
      top: "50%",
      transform: "translateY(-50%)",
      color: "#8b949e",
    },

    agentBadge: {
      background: "rgba(99,179,237,0.12)",
      border: "1px solid rgba(99,179,237,0.25)",
      padding: "5px 14px",
      borderRadius: 20,
      fontSize: 12,
      fontWeight: 600,
      color: "#63b3ed",
      letterSpacing: ".02em",
    },

    iconButton: {
      width: 36,
      height: 36,
      borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.05)",
      background: "rgba(255,255,255,0.03)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      transition: "all .2s",
      color: "#9aa4b2",
      position: "relative",
    },

    notificationDot: {
      position: "absolute",
      top: 7,
      right: 7,
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "#ff5d5d",
    },

    avatar: {
      width: 36,
      height: 36,
      borderRadius: 10,
      background:
        "linear-gradient(135deg,#7f9cf5,#63b3ed,#4fd1c5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: 700,
      fontSize: 13,
      color: "#fff",
      cursor: "pointer",
      boxShadow: "0 0 14px rgba(99,179,237,0.45)",
    },
  };

  return (
    <header style={styles.header}>
      {/* Logo */}
      <Link to="/" style={styles.logoContainer}>
        <img src="/uni_logo.png" alt="UniAgent Logo" style={styles.logoImage} />

        <span style={styles.logoText}>
          Uni<span style={styles.gradient}>Agent</span>
        </span>
      </Link>

      {/* Search */}
      <div style={styles.searchWrapper}>
        <Search size={15} style={styles.searchIcon} />

        <input
          placeholder="Search agents, actions..."
          style={styles.searchInput}
          onFocus={(e) => {
            e.target.style.border = "1px solid rgba(99,179,237,0.6)";
            e.target.style.boxShadow = "0 0 0 2px rgba(99,179,237,0.2)";
          }}
          onBlur={(e) => {
            e.target.style.border = "1px solid rgba(255,255,255,0.06)";
            e.target.style.boxShadow = "none";
          }}
        />
      </div>

      <div style={{ flex: 1 }} />

      {/* Agents badge */}
      <div style={styles.agentBadge}>{agents.length} agents active</div>

      {/* Notification */}
      <button
        style={styles.iconButton}
        onMouseEnter={(e) => {
          e.currentTarget.style.border = "1px solid rgba(255,255,255,0.2)";
          e.currentTarget.style.color = "#e6edf3";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.border = "1px solid rgba(255,255,255,0.05)";
          e.currentTarget.style.color = "#9aa4b2";
        }}
      >
        <Bell size={16} />
        <span style={styles.notificationDot}></span>
      </button>

      {/* Avatar */}
      <div style={styles.avatar}>A</div>
    </header>
  );
}