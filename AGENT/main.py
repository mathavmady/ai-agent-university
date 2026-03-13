"""
main.py
═══════
ZenAI — Agent Manager & Query API

Endpoints:
    POST /api/agents/create     → Create a new agent from purpose statement
    GET  /api/agents            → List all created agents
    POST /api/agent/query       → Spring Boot → LLM bridge (action+params+intent)
    GET  /health                → Health check
"""

import logging
import os
from contextlib import asynccontextmanager
from datetime import datetime, timezone

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s  %(levelname)-8s  %(name)s  %(message)s",
)
log = logging.getLogger("zenai.api")

API_KEY = os.getenv("GOOGLE_API_KEY", "")
MODEL   = os.getenv("GEMINI_MODEL", "gemini-2.5-flash-lite")
HOST    = os.getenv("HOST", "0.0.0.0")
PORT    = int(os.getenv("PORT", "8000"))

if not API_KEY:
    raise EnvironmentError(
        "GOOGLE_API_KEY is not set. "
        "Get a free key at: https://aistudio.google.com/app/apikey"
    )

from agent_manager import AgentManagerAgent
from query_agent import QueryAgent

_agent_manager = None
_query_agent   = None
_agents_store: dict = {}


@asynccontextmanager
async def lifespan(app: FastAPI):
    global _agent_manager, _query_agent
    log.info("Starting ZenAI API  model=%s", MODEL)
    _agent_manager = AgentManagerAgent(api_key=API_KEY, model=MODEL)
    _query_agent   = QueryAgent(api_key=API_KEY, model=MODEL)
    log.info("All agents ready.")
    yield
    log.info("Shutdown complete.")


app = FastAPI(
    title="ZenAI — Agent Manager & Query API",
    description=(
        "**ZenAI Hackathon 2024**\n\n"
        "Create purpose-specific AI agents for university management, "
        "then query them with natural language to get structured action + parameters."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Schemas ───────────────────────────────────────────────────────────────────

class CreateAgentRequest(BaseModel):
    purpose: str = Field(
        ...,
        min_length=5,
        description="Plain-language purpose of the agent.",
        examples=["Manage student records and academic details"],
    )


class QueryRequest(BaseModel):
    """Exact request format sent by Spring Boot to the LLM layer."""
    agentName:      str       = Field(..., description="Name of the domain agent.")
    domain:         str       = Field(..., description="Agent domain e.g. student, exam.")
    allowedActions: list[str] = Field(..., description="Actions the agent can perform.")
    systemPrompt:   str       = Field(..., description="Full system prompt of the agent.")
    userQuery:      str       = Field(..., description="Natural language query from user.")

    model_config = {
        "json_schema_extra": {
            "examples": [
                {
                    "agentName": "Student Management Agent",
                    "domain": "student",
                    "allowedActions": [
                        "create_student",
                        "update_student",
                        "delete_student",
                        "filter_students"
                    ],
                    "systemPrompt": "You manage student records and academic data.",
                    "userQuery": "Show final-year students with GPA above 8"
                }
            ]
        }
    }


# ── Error helper ──────────────────────────────────────────────────────────────

def _api_error(exc: Exception, context: str) -> HTTPException:
    msg = str(exc)
    log.error("%s: %s", context, msg)
    if "quota" in msg.lower() or "429" in msg:
        return HTTPException(status_code=429, detail={
            "status": "error", "errorCode": "QUOTA_EXCEEDED",
            "message": "API quota exceeded. Wait a minute or check https://ai.dev/rate-limit",
        })
    if "API_KEY" in msg or "auth" in msg.lower():
        return HTTPException(status_code=401, detail={
            "status": "error", "errorCode": "AUTH_ERROR", "message": "Invalid API key.",
        })
    return HTTPException(status_code=502, detail={
        "status": "error", "errorCode": "LLM_ERROR", "message": msg,
    })


# ── Routes ────────────────────────────────────────────────────────────────────

@app.get("/health", tags=["System"])
def health():
    return {
        "status":         "ok",
        "model":          MODEL,
        "agents_created": len(_agents_store),
        "timestamp":      datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }


@app.post("/api/agents/create", status_code=201, tags=["Agent Manager"],
          summary="Create a new agent from a purpose statement")
def create_agent(body: CreateAgentRequest):
    """
    Agent Manager LlmAgent sends the purpose to Gemini and returns
    a full agent definition: name, domain, description, systemPrompt, allowedActions.

    **Request:**
    ```json
    { "purpose": "Manage student records and academic details" }
    ```

    **Response:**
    ```json
    {
      "status": "success",
      "agent": {
        "agentId": "agent_001",
        "agentName": "Student Management Agent",
        "domain": "student",
        "description": "...",
        "systemPrompt": "## Role\\n...",
        "allowedActions": ["create_student", "filter_students", ...],
        "createdAt": "2026-03-12T10:00:00+00:00",
        "updatedAt": "2026-03-12T10:00:00+00:00"
      }
    }
    ```
    """
    log.info("POST /api/agents/create  purpose='%s'", body.purpose[:60])
    try:
        result = _agent_manager.create_agent(body.purpose)
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc))
    except Exception as exc:
        raise _api_error(exc, "create_agent")

    agent = result["agent"]
    _agents_store[agent["agentId"]] = agent
    log.info("Stored  id=%s  name='%s'", agent["agentId"], agent["agentName"])
    return result


@app.get("/api/agents", tags=["Agent Manager"],
         summary="List all created agents")
def get_agents():
    """Return all agents created in this server session."""
    agents = list(_agents_store.values())
    return {
        "status": "success",
        "count":  len(agents),
        "agents": [
            {
                "agentId":        a["agentId"],
                "agentName":      a["agentName"],
                "domain":         a["domain"],
                "description":    a["description"],
                "allowedActions": a["allowedActions"],
                "createdAt":      a.get("createdAt"),
            }
            for a in agents
        ],
    }


@app.post("/api/agent/query", tags=["Domain Query"],
          summary="Spring Boot → LLM bridge: process a user query through a domain agent")
def query_agent(body: QueryRequest):
    """
    **Spring Boot → LLM bridge.**

    Spring Boot sends the full agent context + user query.
    Gemini returns structured `action + parameters + intent`.

    ---

    **Request (from Spring Boot):**
    ```json
    {
      "agentName": "Student Management Agent",
      "domain": "student",
      "allowedActions": ["create_student", "update_student", "delete_student", "filter_students"],
      "systemPrompt": "You manage student records and academic data.",
      "userQuery": "Show final-year students with GPA above 8"
    }
    ```

    **Response — on-domain:**
    ```json
    {
      "action": "filter_students",
      "parameters": {
        "year": "final",
        "gpa": { "operator": ">", "value": 8 }
      },
      "intent": "retrieve_students"
    }
    ```

    **Response — off-domain:**
    ```json
    {
      "status": "error",
      "errorCode": "AGENT_DOMAIN_MISMATCH",
      "message": "This query belongs to the Examination Agent."
    }
    ```
    """
    log.info(
        "POST /api/agent/query  agent='%s'  domain=%s  query='%s'",
        body.agentName, body.domain, body.userQuery[:60],
    )
    try:
        result = _query_agent.process_query(
            agent_name      = body.agentName,
            domain          = body.domain,
            allowed_actions = body.allowedActions,
            system_prompt   = body.systemPrompt,
            user_query      = body.userQuery,
        )
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc))
    except Exception as exc:
        raise _api_error(exc, "query_agent")

    return result


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host=HOST, port=PORT, reload=True, log_level="info")