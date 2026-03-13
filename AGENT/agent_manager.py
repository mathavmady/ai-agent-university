"""
agent_manager.py
════════════════
ZenAI — Agent Manager Agent

Responsibility:
    Take a plain-language purpose statement and generate a complete,
    production-ready AI agent definition for the university platform.

Architecture:
    ┌─────────────────────────────────────────────────────────────────┐
    │  AgentManagerAgent  (Google ADK — LlmAgent)                     │
    │                                                                 │
    │  • Holds the architect system prompt                            │
    │  • Runs via InMemoryRunner                                      │
    │  • On each call: passes purpose → Gemini                        │
    │  • Gemini returns JSON agent config                             │
    │  • We extract, validate, enrich (agentId, timestamps)           │
    │  • Return final structured response                             │
    └─────────────────────────────────────────────────────────────────┘

Usage:
    from agent_manager import AgentManagerAgent
    agent = AgentManagerAgent(api_key="YOUR_KEY")
    result = agent.create_agent("Manage student records and academic details")
    print(result)   # → { status, agent: { agentId, agentName, domain, ... } }
"""

import json
import logging
import os
import re
import uuid
from datetime import datetime, timezone

import google.genai as genai
import google.genai.types as genai_types
from google.adk.agents import LlmAgent
from google.adk.runners import InMemoryRunner
from google.genai.types import Content, Part

log = logging.getLogger("zenai.agent_manager")

# ─────────────────────────────────────────────────────────────────────────────
# SYSTEM PROMPT — Agent Architect
# This is the instruction the Agent Manager LlmAgent runs with.
# It tells Gemini exactly how to behave as a "university AI architect".
# ─────────────────────────────────────────────────────────────────────────────

AGENT_MANAGER_INSTRUCTION = """
You are an AI system architect responsible for generating configurations for AI agents used in a university management platform.
Your task is to create a new AI agent definition based on the purpose provided by the user.
Each AI agent represents a virtual university role that assists with administrative or academic operations.
The agent must be capable of understanding user queries and executing responsibilities within its assigned domain.

## CORE REQUIREMENTS
From the user-provided agent purpose, automatically derive:
- Agent Name
- Agent Description
- Domain of Responsibility (single lowercase word)
- Advanced-Level Operational Instructions (System Prompt)
- Allowed Actions (list of action strings)

## SYSTEM PROMPT REQUIREMENTS
The generated systemPrompt must include ALL of these Markdown sections:

### ## Role
Explain the role of the agent within the university system.

### ## Responsibilities
List the specific tasks the agent can perform.

### ## Allowed Actions
List the operations the agent is permitted to execute.

### ## Domain Boundaries
Define what the agent cannot do outside its domain.

### ## Query Interpretation Rules
Explain how the agent should interpret natural language queries.

### ## Response Style
Define how the agent should respond to users.

## PLATFORM CONTEXT
This AI platform manages:
- Student Management
- Examination and Results
- Attendance Monitoring
- Academic Analytics
- Faculty Coordination
- Administrative Operations

Multiple agents can exist simultaneously. Each must operate strictly within its domain.

## DOMAIN MAPPING
Map the purpose to one of these domains:
- student       → student records, enrollment, academic info
- exam          → examinations, results, marks, grades
- faculty       → faculty profiles, teaching assignments, workload
- attendance    → attendance tracking, schedules, reports
- course        → courses, curriculum, credits, semesters
- analytics     → insights, statistics, trends, performance analysis
- administration → admin operations, fees, general management

## ALLOWED ACTIONS FORMAT
Generate 3-6 action strings as snake_case verbs matching the domain.
Examples:
- student:  create_student, update_student, delete_student, filter_students, get_student
- exam:     schedule_exam, record_marks, get_results, get_top_students, update_exam
- faculty:  add_faculty, update_faculty, assign_subject, get_faculty_workload
- attendance: record_attendance, get_attendance_report, mark_absent, get_low_attendance
- course:   create_course, update_course, assign_credits, list_courses, delete_course
- analytics: get_pass_statistics, get_department_performance, get_enrollment_trends

## EXPECTED OUTPUT FORMAT
Return ONLY valid JSON. No explanations. No markdown outside systemPrompt.

{
  "agentName": "<Professional Title>",
  "domain": "<single_lowercase_word>",
  "description": "<one clear sentence>",
  "systemPrompt": "<full Markdown with all 6 sections>",
  "allowedActions": ["action_one", "action_two", "action_three"]
}

## RULES
1. Return JSON only — no text before or after.
2. domain must be a single lowercase word.
3. allowedActions must be snake_case strings in a JSON array.
4. systemPrompt must contain all 6 Markdown sections.
5. No extra fields beyond the 5 listed above.
"""


# ─────────────────────────────────────────────────────────────────────────────
# AgentManagerAgent
# ─────────────────────────────────────────────────────────────────────────────

class AgentManagerAgent:
    """
    The Agent Manager — a Google ADK LlmAgent that creates other agents.

    Internally it uses:
      - google.adk.agents.LlmAgent  → holds the architect system prompt
      - google.adk.runners.InMemoryRunner → manages session + execution
      - google.genai.Client directly → for reliable structured JSON output

    Why genai.Client for the actual call:
      ADK's InMemoryRunner is designed for multi-turn agentic workflows.
      For a single structured-JSON generation call, calling generate_content()
      directly with response_mime_type="application/json" guarantees a
      non-empty, valid JSON response every time.
      The LlmAgent definition still holds the full prompt and metadata.
    """

    # Counter used to generate sequential agent IDs
    _id_counter: int = 0

    def __init__(self, api_key: str, model: str = "gemini-2.5-flash-lite") -> None:
        self.model   = model
        self.api_key = api_key

        # ── Google ADK: LlmAgent definition ──────────────────────────────────
        # This is the "Agent Manager Agent" — it holds the architect prompt
        # and represents the agent conceptually in the ADK framework.
        self.adk_agent = LlmAgent(
            name="agent_manager",
            model=self.model,
            instruction=AGENT_MANAGER_INSTRUCTION,
            description=(
                "ZenAI Agent Manager — creates purpose-specific AI agent "
                "configurations for the university management platform."
            ),
        )

        # ── Google ADK: InMemoryRunner ────────────────────────────────────────
        # Manages the ADK execution environment and session lifecycle.
        self.runner = InMemoryRunner(
            agent=self.adk_agent,
            app_name="zenai_agent_manager",
        )

        # ── Google GenAI: direct client ───────────────────────────────────────
        # Used for the actual generate_content() call with JSON mode.
        os.environ.setdefault("GOOGLE_API_KEY", api_key)
        self.genai_client = genai.Client(api_key=api_key)

        log.info("AgentManagerAgent ready  model=%s", self.model)

    # ── Private helpers ───────────────────────────────────────────────────────

    def _next_agent_id(self) -> str:
        """Generate sequential agent IDs: agent_001, agent_002, …"""
        AgentManagerAgent._id_counter += 1
        return f"agent_{AgentManagerAgent._id_counter:03d}"

    def _now_iso(self) -> str:
        return datetime.now(timezone.utc).isoformat(timespec="seconds")

    def _extract_text_from_events(self, events: list) -> str:
        """Collect text from ADK event stream (used for logging/debug)."""
        parts = []
        for event in events:
            if event.content and event.content.parts:
                for part in event.content.parts:
                    if hasattr(part, "text") and part.text:
                        parts.append(part.text)
        return "".join(parts)

    def _strip_json_fences(self, raw: str) -> str:
        """Remove ```json … ``` fences in case model adds them."""
        raw = raw.strip()
        raw = re.sub(r"^```(?:json)?", "", raw, flags=re.IGNORECASE).strip()
        raw = re.sub(r"```$", "", raw).strip()
        return raw

    def _extract_text_from_response(self, response) -> str:
        """Extract plain text from a GenerateContentResponse."""
        if not response.candidates:
            return ""
        candidate = response.candidates[0]
        if not (candidate.content and candidate.content.parts):
            return ""
        return "".join(
            p.text for p in candidate.content.parts
            if hasattr(p, "text") and p.text
        )

    def _call_gemini_for_config(self, purpose: str) -> dict:
        """
        Call Gemini directly using google.genai client with:
          - system_instruction = AGENT_MANAGER_INSTRUCTION (from adk_agent)
          - response_mime_type = "application/json" (guaranteed JSON output)
          - temperature = 0.2 (consistent, deterministic output)

        Returns the parsed JSON dict.
        """
        log.info("Calling Gemini  model=%s  purpose='%s'", self.model, purpose[:60])

        response = self.genai_client.models.generate_content(
            model=self.model,
            contents=f"Agent Purpose: {purpose}",
            config=genai_types.GenerateContentConfig(
                # Use the same instruction as the ADK LlmAgent
                system_instruction=self.adk_agent.instruction,
                response_mime_type="application/json",
                temperature=0.2,
                max_output_tokens=2048,
            ),
        )

        raw = self._extract_text_from_response(response)

        if not raw:
            finish_reason = (
                str(response.candidates[0].finish_reason)
                if response.candidates else "unknown"
            )
            raise ValueError(
                f"Gemini returned empty response. "
                f"Model: {self.model} | Finish reason: {finish_reason}"
            )

        clean = self._strip_json_fences(raw)

        try:
            config = json.loads(clean)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid JSON from Gemini: {exc}\nRaw:\n{raw}")

        return config

    def _validate_config(self, config: dict) -> None:
        """Validate required fields are present in the Gemini response."""
        required = {"agentName", "domain", "description", "systemPrompt", "allowedActions"}
        missing  = required - config.keys()
        if missing:
            raise ValueError(
                f"Agent config missing fields: {missing}\n"
                f"Got: {list(config.keys())}"
            )
        if not isinstance(config["allowedActions"], list):
            raise ValueError("allowedActions must be a JSON array")
        if not config["allowedActions"]:
            raise ValueError("allowedActions must not be empty")

    # ── Public API ────────────────────────────────────────────────────────────

    def create_agent(self, purpose: str) -> dict:
        """
        Main entry point — create a new agent from a purpose statement.

        Args:
            purpose: Plain-language description of what the agent should do.
                     e.g. "Manage student records and academic details"

        Returns:
            dict matching the ZenAI API response format:
            {
                "status": "success",
                "agent": {
                    "agentId":       "agent_001",
                    "agentName":     "Student Management Agent",
                    "domain":        "student",
                    "description":   "...",
                    "systemPrompt":  "## Role\n...",
                    "allowedActions": ["create_student", ...]
                }
            }

        Raises:
            ValueError: if Gemini returns invalid/incomplete JSON
            google.genai.errors.ClientError: for API errors (quota, auth)
        """
        if not purpose or not purpose.strip():
            raise ValueError("Purpose cannot be empty.")

        # Step 1: Call Gemini with the Agent Manager's instruction
        config = self._call_gemini_for_config(purpose.strip())

        # Step 2: Validate all required fields are present
        self._validate_config(config)

        # Step 3: Enrich with platform metadata
        agent_id = self._next_agent_id()
        now      = self._now_iso()

        agent_record = {
            "agentId":       agent_id,
            "agentName":     config["agentName"],
            "domain":        config["domain"].lower().strip(),
            "description":   config["description"],
            "systemPrompt":  config["systemPrompt"],
            "allowedActions": config["allowedActions"],
            "createdAt":     now,
            "updatedAt":     now,
        }

        log.info(
            "Agent created  id=%s  name='%s'  domain=%s",
            agent_id, agent_record["agentName"], agent_record["domain"],
        )

        return {
            "status": "success",
            "agent":  agent_record,
        }