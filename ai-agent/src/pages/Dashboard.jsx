import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bot,
  GraduationCap,
  FileText,
  CalendarCheck,
  BarChart3,
  ArrowRight,
  Users,
  Activity,
} from "lucide-react";

import { useAgents } from "../hooks/useAgents";
import { getDomainConfig } from "../utils/helpers";
import { dashboardService } from "../services/dashboardService";

const features = [
  {
    icon: GraduationCap,
    title: "Student Management",
    desc: "Enroll, update, and query student records with natural language",
    color: "#63b3ed",
    action: "student",
  },
  {
    icon: FileText,
    title: "Exam & Results",
    desc: "Schedule exams, record marks, and generate summaries",
    color: "#f6ad55",
    action: "exam",
  },
  {
    icon: CalendarCheck,
    title: "Attendance Tracking",
    desc: "Monitor attendance and detect students below threshold",
    color: "#4fd1c5",
    action: "attendance",
  },
  {
    icon: BarChart3,
    title: "Analytics & Insights",
    desc: "Department comparisons and performance trends",
    color: "#b794f4",
    action: "analytics",
  },
];

export default function Dashboard() {
  const { agents, loading } = useAgents();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    dashboardService.getStats().then(setStats);
  }, []);

  const statCards = [
    {
      label: "Students",
      value: stats?.totalStudents || 0,
      icon: GraduationCap,
      color: "#63b3ed",
    },
    {
      label: "Exams",
      value: stats?.totalExams || 0,
      icon: FileText,
      color: "#f6ad55",
    },
    {
      label: "Attendance",
      value: stats ? `${stats.avgAttendance.toFixed(1)}%` : "0%",
      icon: CalendarCheck,
      color: "#4fd1c5",
    },
    {
      label: "Departments",
      value: stats?.departments || 0,
      icon: Users,
      color: "#b794f4",
    },
  ];

  const domainCount = agents.reduce((acc, a) => {
    const d = a.domain || "default";
    acc[d] = (acc[d] || 0) + 1;
    return acc;
  }, {});

  const styles = {
    container: {
      padding: "40px",
      maxWidth: 1200,
      margin: "0 auto",
      fontFamily: "Inter, sans-serif",
    },

    hero: {
      marginBottom: 40,
    },

    badge: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      padding: "6px 14px",
      borderRadius: 20,
      background: "rgba(99,179,237,0.12)",
      border: "1px solid rgba(99,179,237,0.3)",
      fontSize: 12,
      fontWeight: 600,
      marginBottom: 14,
    },

    title: {
      fontSize: 40,
      fontWeight: 800,
      lineHeight: 1.15,
      marginBottom: 12,
    },

    gradient: {
      background: "linear-gradient(90deg,#63b3ed,#7f9cf5)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },

    desc: {
      maxWidth: 520,
      color: "#8b949e",
      fontSize: 15,
      lineHeight: 1.7,
    },

    statsGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
      gap: 18,
      marginBottom: 40,
    },

    statCard: {
      padding: 22,
      borderRadius: 16,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
      backdropFilter: "blur(6px)",
      transition: "all .25s ease",
      cursor: "default",
    },

    statIcon: {
      width: 42,
      height: 42,
      borderRadius: 12,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 12,
    },

    statValue: {
      fontSize: 28,
      fontWeight: 800,
      marginBottom: 4,
    },

    statLabel: {
      fontSize: 13,
      color: "#8b949e",
    },

    mainGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 320px",
      gap: 28,
    },

    featureGrid: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 16,
    },

    featureCard: {
      padding: 20,
      borderRadius: 16,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
      cursor: "pointer",
      transition: "all .25s",
    },

    featureIcon: {
      width: 40,
      height: 40,
      borderRadius: 10,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      marginBottom: 10,
    },

    agentsCard: {
      padding: 22,
      borderRadius: 16,
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.06)",
    },

    agentRow: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      padding: "10px 0",
    },

    agentIcon: {
      width: 30,
      height: 30,
      borderRadius: 8,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
  };

  return (
    <div style={styles.container}>
      {/* HERO */}

      <div style={styles.hero}>
        <div style={styles.badge}>
          <Activity size={14} /> Platform Overview
        </div>

        <h1 style={styles.title}>
          University AI <br />
          <span style={styles.gradient}>Management Hub</span>
        </h1>

        <p style={styles.desc}>
          Manage your institution with AI-powered agents for students, exams,
          attendance tracking, and performance analytics.
        </p>
      </div>

      {/* STATS */}

      <div style={styles.statsGrid}>
        {statCards.map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            style={styles.statCard}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow =
                "0 18px 40px rgba(0,0,0,0.35)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <div
              style={{
                ...styles.statIcon,
                background: `${color}22`,
              }}
            >
              <Icon size={20} color={color} />
            </div>

            <div style={styles.statValue}>{value}</div>
            <div style={styles.statLabel}>{label}</div>
          </div>
        ))}
      </div>

      {/* MAIN GRID */}

      <div style={styles.mainGrid}>
        {/* FEATURES */}

        <div>
          <h2 style={{ marginBottom: 16 }}>Agent Domains</h2>

          <div style={styles.featureGrid}>
            {features.map(({ icon: Icon, title, desc, color, action }) => (
              <div
                key={title}
                style={styles.featureCard}
                onClick={() => navigate("/agents/create")}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 15px 35px rgba(0,0,0,0.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    ...styles.featureIcon,
                    background: `${color}22`,
                  }}
                >
                  <Icon size={18} color={color} />
                </div>

                <div style={{ fontWeight: 700, marginBottom: 4 }}>{title}</div>

                <div
                  style={{
                    fontSize: 13,
                    color: "#8b949e",
                  }}
                >
                  {desc}
                </div>

                {domainCount[action] > 0 && (
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 12,
                      color,
                      fontWeight: 600,
                    }}
                  >
                    {domainCount[action]} agent active
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* AGENTS */}

        <div style={styles.agentsCard}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 14,
              fontWeight: 700,
            }}
          >
            <span>My Agents</span>

            <button
              onClick={() => navigate("/agents")}
              style={{
                border: "none",
                background: "none",
                cursor: "pointer",
                color: "#63b3ed",
              }}
            >
              View all <ArrowRight size={14} />
            </button>
          </div>

          {loading ? (
            <div style={{ textAlign: "center" }}>Loading...</div>
          ) : agents.length === 0 ? (
            <div style={{ textAlign: "center" }}>No agents yet</div>
          ) : (
            agents.slice(0, 5).map((agent) => {
              const cfg = getDomainConfig(agent.domain);

              return (
                <div key={agent.id} style={styles.agentRow}>
                  <div
                    style={{
                      ...styles.agentIcon,
                      background: cfg.bg,
                    }}
                  >
                    <Bot size={14} color={cfg.color} />
                  </div>

                  <div>
                    <div style={{ fontWeight: 600 }}>{agent.name}</div>

                    <div
                      style={{
                        fontSize: 12,
                        color: "#8b949e",
                      }}
                    >
                      {cfg.label}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}