import React from "react"

export default function ResultTable({ data }) {

  if (!data || data.length === 0) {
    return (
      <div style={{
        padding: "16px",
        background: "var(--bg-card)",
        borderRadius: "10px",
        border: "1px solid var(--border)"
      }}>
        No records found.
      </div>
    )
  }

  const columns = Object.keys(data[0])

  return (
    <div style={{
      background: "var(--bg-card)",
      borderRadius: 12,
      border: "1px solid var(--border)",
      overflow: "hidden",
      marginTop: 8
    }}>

      <table style={{
        width: "100%",
        borderCollapse: "collapse",
        fontSize: 13
      }}>

        <thead style={{
          background: "var(--bg-secondary)",
          textTransform: "uppercase",
          fontSize: 11
        }}>
          <tr>
            {columns.map(col => (
              <th key={col} style={{
                padding: "10px",
                textAlign: "left",
                borderBottom: "1px solid var(--border)"
              }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data.map((row, i) => (
            <tr key={i} style={{
              borderBottom: "1px solid var(--border)"
            }}>
              {columns.map(col => (
                <td key={col} style={{
                  padding: "10px",
                  color: "var(--text-secondary)"
                }}>
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  )
}