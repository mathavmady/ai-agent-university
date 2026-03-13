import React from 'react'
import { Bot, User, AlertCircle } from 'lucide-react'
import { formatTimestamp } from '../../utils/helpers'

/* ---------------- TABLE COMPONENT ---------------- */

function DataTable({ data }) {

  if (!data || !Array.isArray(data) || data.length === 0) return null

  const keys = Object.keys(data[0])

  const renderCell = (key, value) => {

    if (key.toLowerCase().includes("gpa") || key.toLowerCase().includes("score")) {

      const num = Number(value)

      const color =
        num >= 8 ? "#38a169" :
        num >= 7 ? "#d69e2e" :
        "#e53e3e"

      return (
        <span style={{
          padding: "4px 9px",
          borderRadius: 8,
          fontSize: 11,
          fontWeight: 600,
          background: `${color}20`,
          color
        }}>
          {value}
        </span>
      )
    }

    return String(value ?? "")
  }

  const formatHeader = (key) =>
    key.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase())

  return (
    <div style={{
      marginTop: 12,
      overflowX: "auto",
      borderRadius: 10,
      border: "1px solid var(--border)",
      background: "var(--bg-secondary)"
    }}>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 13
      }}>

        {/* HEADER */}

        <thead>
          <tr style={{
            background: "rgba(255,255,255,0.05)"
          }}>
            {keys.map(k => (
              <th
                key={k}
                style={{
                  padding: "10px 14px",
                  textAlign: "left",
                  color: "var(--text-muted)",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  fontSize: 11,
                  borderBottom: "1px solid var(--border)"
                }}
              >
                {formatHeader(k)}
              </th>
            ))}
          </tr>
        </thead>

        {/* BODY */}

        <tbody>
          {data.map((row, i) => (
            <tr
              key={i}
              style={{
                background: i % 2 === 0 ? "transparent" : "rgba(255,255,255,0.02)",
                borderBottom: "1px solid var(--border)"
              }}
            >
              {keys.map(k => (
                <td
                  key={k}
                  style={{
                    padding: "10px 14px",
                    color: "var(--text-secondary)"
                  }}
                >
                  {renderCell(k, row[k])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  )
}

/* ---------------- MESSAGE BUBBLE ---------------- */

export default function MessageBubble({ message }) {

  const isUser = message.role === "user"
  const isError = message.isError

  return (
    <div
      style={{
        display: "flex",
        gap: 14,
        flexDirection: isUser ? "row-reverse" : "row",
        marginBottom: 18
      }}
    >

      {/* AVATAR */}

      <div
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          flexShrink: 0,
          background: isUser
            ? "var(--gradient-purple)"
            : "var(--gradient-primary)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
        }}
      >
        {isUser ? <User size={15} color="#fff"/> : <Bot size={15} color="#fff"/>}
      </div>

      {/* MESSAGE AREA */}

      <div style={{
        maxWidth: "72%",
        display: "flex",
        flexDirection: "column",
        gap: 6
      }}>

        {/* MESSAGE BUBBLE */}

        <div
          style={{
            padding: "14px 16px",
            borderRadius: isUser
              ? "18px 6px 18px 18px"
              : "6px 18px 18px 18px",
            background: isUser
              ? "linear-gradient(135deg, rgba(183,148,244,0.18), rgba(159,122,234,0.12))"
              : isError
              ? "rgba(252,129,129,0.1)"
              : "var(--bg-card)",
            border: `1px solid ${
              isUser
                ? "rgba(183,148,244,0.3)"
                : isError
                ? "rgba(252,129,129,0.25)"
                : "var(--border)"
            }`,
            fontSize: 14,
            color: isError
              ? "var(--accent-rose)"
              : "var(--text-primary)",
            lineHeight: 1.6
          }}
        >

          {/* ERROR */}

          {isError && (
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              marginBottom: 6,
              fontWeight: 600
            }}>
              <AlertCircle size={14}/> Error
            </div>
          )}

          {/* TEXT */}

          {message.content && (
            <div style={{ whiteSpace: "pre-line" }}>
              {message.content}
            </div>
          )}

          {/* TABLE */}

          {message.tableData && (
            <DataTable data={message.tableData}/>
          )}

        </div>

        {/* FOOTER */}

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          fontSize: 11
        }}>

          {message.actionExecuted && (
            <span style={{
              fontFamily: "var(--font-mono)",
              color: "var(--accent-secondary)",
              background: "rgba(79,209,197,0.1)",
              border: "1px solid rgba(79,209,197,0.25)",
              padding: "2px 7px",
              borderRadius: 5
            }}>
              ⚡ {message.actionExecuted}
            </span>
          )}

          <span style={{ color: "var(--text-muted)" }}>
            {formatTimestamp(message.timestamp)}
          </span>

        </div>

      </div>
    </div>
  )
}