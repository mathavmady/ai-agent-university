import React,{useEffect,useRef} from "react"
import MessageBubble from "./MessageBubble"
import ChatInput from "./ChatInput"
import Loader from "../common/Loader"
import {Bot,Sparkles} from "lucide-react"
import {getDomainConfig} from "../../utils/helpers"

export default function ChatWindow({agent,messages,sending,onSend}){

  const bottomRef = useRef(null)
  const cfg = getDomainConfig(agent?.domain)

  useEffect(()=>{
    bottomRef.current?.scrollIntoView({behavior:"smooth"})
  },[messages,sending])

  if(!agent) return (
    <div style={{
      flex:1,
      display:"flex",
      alignItems:"center",
      justifyContent:"center",
      flexDirection:"column",
      gap:16
    }}>
      <Bot size={40} color="var(--accent-primary)" />
      <p>Select an agent to start chatting</p>
    </div>
  )

  const name = agent.name || agent.agentName

  return (
    <div style={{
      display:"flex",
      flexDirection:"column",
      height:"100%"
    }}>

      {/* Header */}

      <div style={{
        padding:"16px 24px",
        borderBottom:"1px solid var(--border)",
        display:"flex",
        alignItems:"center",
        gap:12
      }}>

        <div style={{
          width:40,
          height:40,
          borderRadius:12,
          background:cfg.bg,
          border:`1px solid ${cfg.color}33`,
          display:"flex",
          alignItems:"center",
          justifyContent:"center"
        }}>
          <Bot size={18} color={cfg.color}/>
        </div>

        <div>
          <div style={{fontWeight:700}}>
            {name}
          </div>
          <div style={{fontSize:12,color:"var(--text-muted)"}}>
            {cfg.label} agent
          </div>
        </div>

      </div>

      {/* Messages */}

      <div style={{
        flex:1,
        overflowY:"auto",
        padding:"24px",
        display:"flex",
        flexDirection:"column"
      }}>

        {messages.map(msg=>(
          <MessageBubble key={msg.id} message={msg}/>
        ))}

        {sending && (
          <div style={{
            display:"flex",
            alignItems:"center",
            gap:10,
            marginTop:10
          }}>
            <Loader size={14}/>
            <span style={{
              fontSize:13,
              color:"var(--text-muted)"
            }}>
              Thinking...
            </span>
          </div>
        )}

        <div ref={bottomRef}/>

      </div>

      {/* Input */}

      <div style={{
        padding:"16px 24px",
        borderTop:"1px solid var(--border)"
      }}>
        <ChatInput
          onSend={onSend}
          disabled={sending}
          placeholder={`Ask ${name} something…`}
        />
      </div>

    </div>
  )
}