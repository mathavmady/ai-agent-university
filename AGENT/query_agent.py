"""
query_agent.py
══════════════
ZenAI — NL2SQL Query Agent

Converts natural language queries into SQL safely.
"""

import json
import logging
import os
import re

import google.genai as genai
import google.genai.types as genai_types

log = logging.getLogger("zenai.query_agent")


# ───────────────────────────────────────────────
# DOMAIN TABLE ACCESS
# ───────────────────────────────────────────────

AGENT_TABLES = {
    "student": ["student"],
    "exam": ["exam", "student"],
    "attendance": ["attendance", "student"],
    "analytics": ["student", "exam", "attendance"]
}


# ───────────────────────────────────────────────
# DATABASE SCHEMA
# ───────────────────────────────────────────────

DATABASE_SCHEMA = """
TABLE student(
    id INT,
    name TEXT,
    department TEXT,
    year TEXT,
    gpa FLOAT
)

TABLE exam(
    id INT,
    subject TEXT,
    date TEXT
)

TABLE attendance(
    id INT,
    student_id INT,
    percentage FLOAT
)

RELATIONSHIPS:
student.id = attendance.student_id
"""


# ───────────────────────────────────────────────
# PROMPT TEMPLATE
# ───────────────────────────────────────────────

QUERY_AGENT_INSTRUCTION_TEMPLATE = """
{system_prompt}

---

You are an AI database query assistant.

Agent Domain: {domain}

Allowed Tables:
{allowed_tables}

Database Schema:
{schema}

---

## OUTPUT RULES

You must ALWAYS return ONLY a valid JSON object.

No text.
No explanation outside JSON.

Return EXACTLY this structure:

{{
  "intent": "<what the user is asking>",
  "query": "<SQL SELECT query>",
  "explanation": "<short explanation>"
}}

---

## SQL RULES

1. Only generate SELECT queries.
2. Never generate INSERT, UPDATE, DELETE, DROP or ALTER.
3. Only use allowed tables.
4. Use correct SQL syntax.

---

## Example

User Query: Show students with GPA above 8

{{
  "intent": "retrieve students with GPA above 8",
  "query": "SELECT * FROM student WHERE gpa > 8;",
  "explanation": "This query retrieves students whose GPA is greater than 8."
}}

---

Return JSON ONLY.
"""


# ───────────────────────────────────────────────
# QUERY AGENT
# ───────────────────────────────────────────────

class QueryAgent:

    def __init__(self, api_key: str, model: str = "gemini-2.5-flash-lite"):

        self.model = model
        self.genai_client = genai.Client(api_key=api_key)

        os.environ.setdefault("GOOGLE_API_KEY", api_key)

        log.info("QueryAgent ready model=%s", self.model)


    # ───────────────────────────────────────────
    # Build prompt
    # ───────────────────────────────────────────

    def _build_prompt(self, domain: str, system_prompt: str):

        tables = AGENT_TABLES.get(domain, [])

        return QUERY_AGENT_INSTRUCTION_TEMPLATE.format(
            system_prompt=system_prompt,
            domain=domain,
            allowed_tables=", ".join(tables),
            schema=DATABASE_SCHEMA
        )


    # ───────────────────────────────────────────
    # Extract text from Gemini response
    # ───────────────────────────────────────────

    def _extract_text(self, response):

        if not response.candidates:
            return ""

        candidate = response.candidates[0]

        if not candidate.content:
            return ""

        parts = candidate.content.parts

        if not parts:
            return ""

        return "".join(
            p.text for p in parts
            if hasattr(p, "text") and p.text
        )


    # ───────────────────────────────────────────
    # Remove markdown fences
    # ───────────────────────────────────────────

    def _strip_json_fences(self, raw):

        raw = raw.strip()

        raw = re.sub(r"^```(?:json)?", "", raw, flags=re.IGNORECASE).strip()
        raw = re.sub(r"```$", "", raw).strip()

        return raw


    # ───────────────────────────────────────────
    # SQL safety validation
    # ───────────────────────────────────────────

    def _validate_sql(self, sql: str):

        sql_lower = sql.lower()

        if not sql_lower.startswith("select"):
            raise ValueError("Only SELECT queries allowed")

        forbidden = ["insert", "update", "delete", "drop", "alter"]

        for keyword in forbidden:
            if keyword in sql_lower:
                raise ValueError("Unsafe SQL detected")


    # ───────────────────────────────────────────
    # Process query
    # ───────────────────────────────────────────

    def process_query(
        self,
        agent_name: str,
        domain: str,
        allowed_actions: list[str],
        system_prompt: str,
        user_query: str,
    ) -> dict:

        if not user_query.strip():
            raise ValueError("userQuery cannot be empty")

        prompt = self._build_prompt(domain, system_prompt)

        log.info(
            "Processing query agent='%s' domain=%s query='%s'",
            agent_name,
            domain,
            user_query[:80],
        )

        response = self.genai_client.models.generate_content(

            model=self.model,

            contents=f"""{prompt}

User Query:
{user_query}

Generate the JSON response now.
""",

            config=genai_types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.3,
                max_output_tokens=512,
            ),
        )

        raw = self._extract_text(response)

        if not raw:
            raise ValueError("Gemini returned empty response")

        clean = self._strip_json_fences(raw)

        log.info("Raw LLM output: %s", clean)

        try:
            result = json.loads(clean)

        except json.JSONDecodeError as exc:
            raise ValueError(
                f"Gemini returned invalid JSON: {exc}\nRaw response:\n{raw}"
            )

        # Validate SQL
        query = result.get("query", "")

# Only validate if SQL exists
        if query:

            if not query.lower().startswith("select"):

                return {
                    "status": "error",
                    "errorCode": "INVALID_QUERY",
                    "message": "The request is not a valid database retrieval query."
                }

            self._validate_sql(query)

        return result