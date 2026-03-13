import React from "react"
import { useState, useRef } from "react"
import { Send } from "lucide-react"

export default function ChatInput({ onSend, disabled, placeholder }) {

  const [value, setValue] = useState("")
  const textareaRef = useRef(null)

  const submit = () => {
    if (!value.trim() || disabled) return
    onSend(value.trim())
    setValue("")
    textareaRef.current?.focus()
  }

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  return (
    <div style={{ position: "relative" }}>

      <div style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-end",
        background: "var(--bg-card)",
        border: "1px solid var(--border-bright)",
        borderRadius: 14,
        padding: "10px 12px",
        boxShadow: "var(--shadow-md)"
      }}>

        <textarea
          ref={textareaRef}
          value={value}
          disabled={disabled}
          rows={1}
          onChange={(e) => {
            setValue(e.target.value)
            e.target.style.height = "auto"
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px"
          }}
          onKeyDown={handleKey}
          placeholder={placeholder}
          style={{
            flex: 1,
            background: "none",
            border: "none",
            outline: "none",
            resize: "none",
            color: "var(--text-primary)",
            fontSize: 14,
            lineHeight: 1.6,
            maxHeight: 120
          }}
        />

        <button
          onClick={submit}
          disabled={!value.trim() || disabled}
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            border: "none",
            cursor: "pointer",
            background: value.trim() ? "var(--gradient-primary)" : "var(--bg-secondary)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Send size={14} color={value.trim() ? "#fff" : "var(--text-muted)"} />
        </button>

      </div>
    </div>
  )
}