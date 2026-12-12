<div align="center">

<br/>

# 🎓 AI Agent University
### Intelligent University Management System

<br/>

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/Spring%20Boot-3.3.2-6DB33F?style=flat-square&logo=springboot&logoColor=white"/>
  <img src="https://img.shields.io/badge/Java-21-ED8B00?style=flat-square&logo=openjdk&logoColor=white"/>
  <img src="https://img.shields.io/badge/Vite-7.3.1-646CFF?style=flat-square&logo=vite&logoColor=white"/>
  <img src="https://img.shields.io/badge/MySQL-8.0-4479A1?style=flat-square&logo=mysql&logoColor=white"/>
</p>

<p>
  <img src="https://img.shields.io/badge/LLM-Gemini%202.5%20Flash%20Lite-4285F4?style=flat-square&logo=google"/>
  <img src="https://img.shields.io/badge/AI-Agent-System-enabled-purple?style=flat-square"/>
  <img src="https://img.shields.io/badge/License-Open%20Source-blue?style=flat-square"/>
</p>

<br/>

*A full-stack university administration platform powered by AI agents that interact with university data using natural language.*

<br/>

</div>

---

# Overview

AI Agent University is a full-stack university management platform that integrates conversational AI into academic administration.

The system enables administrators and faculty to interact with university data using natural language through intelligent AI agents powered by **Google Gemini 2.5 Flash Lite**.

Users can perform tasks such as querying student records, viewing analytics, and interacting with departmental AI agents through a modern web interface.

---

# Key Features

## 🤖 Conversational AI

A chat interface allows users to interact with the system using natural language.

Examples of supported queries:

- "Show attendance for CSE students this week"
- "List students who scored above 90% in the last exam"
- "Create a new AI agent for the admissions department"

The AI system interprets queries and returns structured responses.

---

## 🧠 AI Agent Management

Administrators can create and manage AI agents assigned to specific departments or functions.

Examples include:

- Admissions assistant
- Attendance monitoring agent
- Examination analytics agent
- Student support assistant

Each agent can be configured with a specific role and behavior.

---

## 📊 Analytics Dashboard

The dashboard provides real-time insights into university operations.

Available metrics include:

- Student enrollment statistics
- Attendance tracking
- Exam performance analysis
- AI agent activity

---

## 🏫 University Data Management

The system provides a backend data layer for managing:

- Student records
- Attendance logs
- Exam results
- Department information

All data is stored in a MySQL database and accessed through REST APIs.

---

# Tech Stack

| Layer | Technology |
|------|------------|
| Frontend | React 19, Vite, React Router |
| UI | Material UI, Framer Motion |
| Backend | Spring Boot 3.3.2, Java 21 |
| Database | MySQL 8, Hibernate / JPA |
| AI Engine | Google Gemini 2.5 Flash Lite |
| Build Tools | Maven, Node.js |

---

# Project Structure

```
ai-agent-university/
│
├── ai-agent/                      # React Frontend
│   └── src/
│       ├── components/
│       │   ├── chat/
│       │   ├── agents/
│       │   └── layout/
│       │
│       ├── pages/
│       │   ├── Dashboard
│       │   ├── ChatPage
│       │   ├── AgentsPage
│       │   └── CreateAgentPage
│       │
│       ├── services/              # API layer
│       ├── hooks/
│       └── utils/
│
└── aiagent/                       # Spring Boot Backend
    └── src/main/java/com/university/aiagent/
        ├── controller/
        │   ├── AgentController
        │   ├── ChatController
        │   └── DashboardController
        │
        ├── service/
        │   ├── AgentService
        │   ├── ChatService
        │   ├── LlmService
        │   └── StudentService
        │
        ├── entity/
        │   ├── Agent
        │   ├── Student
        │   ├── Attendance
        │   └── Exam
        │
        └── repository/
            └── Spring Data JPA repositories
```

---

# AI Integration (Gemini 2.5 Flash Lite)

The AI functionality is powered by **Google Gemini 2.5 Flash Lite**.

The backend communicates with the Gemini API through the `LlmService` component.

### System Flow

```
User Message
     │
     ▼
ChatController (Spring Boot)
     │
     ▼
LlmService
     │
     ▼
Gemini 2.5 Flash Lite API
     │
     ▼
AI Response
     │
     ▼
Frontend Chat Interface
```

---

# Gemini Configuration

Add the following configuration in:

```
aiagent/src/main/resources/application.properties
```

```
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/university_ai
spring.datasource.username=root
spring.datasource.password=yourpassword

spring.jpa.hibernate.ddl-auto=update

gemini.api.key=YOUR_GOOGLE_API_KEY
gemini.model=gemini-2.5-flash-lite
```

---

# Quick Start

## Prerequisites

```
Java 21
Node.js 18+
Maven 3.6+
MySQL 8+
```

---

# 1 — Create Database

```sql
CREATE DATABASE university_ai
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

---

# 2 — Start Backend

```
cd aiagent
./mvnw clean install
./mvnw spring-boot:run
```

Backend runs at:

```
http://localhost:8080
```

---

# 3 — Start Frontend

```
cd ai-agent
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# API Reference

Base URL:

```
http://localhost:8080
```

| Method | Endpoint | Description |
|------|---------|-------------|
| GET | `/api/agents` | List all agents |
| POST | `/api/agents` | Create a new agent |
| PUT | `/api/agents/{id}` | Update an agent |
| DELETE | `/api/agents/{id}` | Delete an agent |
| POST | `/api/chat` | Send chat message |
| GET | `/api/dashboard/stats` | Get analytics data |
| GET | `/api/students` | List students |
| GET | `/api/attendance` | Get attendance records |
| GET | `/api/exams` | Get exam results |

---

# Production Build

Backend

```
cd aiagent
./mvnw clean package
java -jar target/aiagent-0.0.1-SNAPSHOT.jar
```

Frontend

```
cd ai-agent
npm run build
```

Serve the `dist/` folder using **Nginx or any static server**.

---

# Contributing

```
git checkout -b feature/your-feature
git commit -m "feat: describe your change"
git push origin feature/your-feature
```

Commit types:

```
feat
fix
docs
refactor
test
```

---

# Acknowledgements

Spring Boot  
React  
Vite  
Google Gemini  
Google ADK

---

<div align="center">
<sub>Built with care — intelligent university management powered by AI.</sub>
</div>
