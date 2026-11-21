# FoodEase — System Architecture

This document outlines the architectural plan for **FoodEase**, an AI-powered food assistance web application. It distinguishes between currently initialized starter assets and planned system capabilities.

---

## 1. High-Level Architecture Overview

The system is designed around a decoupled client-server architecture with an AI orchestration and tool integration layer:

```mermaid
flowchart TD
    subgraph FrontendLayer ["Frontend Layer (Planned)"]
        Frontend["React + TypeScript Frontend [Planned]"]
    end

    subgraph BackendLayer ["Backend Layer (Django)"]
        Backend["Django REST Framework API [Planned]"]
    end

    subgraph DataLayer ["Data Layer"]
        Database[("MySQL Database [Locally Installed, Connection Planned]")]
    end

    subgraph AILayer ["AI & Integration Layer (Planned)"]
        Gemini["Google Gemini API [Planned]"]
        MCP["MCP Integration [Planned]"]
    end

    Frontend --> Backend
    Backend --> Database
    Backend --> Gemini
    Backend <--> MCP
```

---

## 2. Layer-by-Layer Implementation Breakdown

| Layer | Component | Current Implementation Status | Planned Target Architecture |
| :--- | :--- | :--- | :--- |
| **Frontend** | React SPA | **Empty folder skeleton:** `frontend/src/` subdirectories exist. Build configuration (Vite, TypeScript, Tailwind) not yet initialized. | Single Page Application (SPA) built with React, TypeScript, and Vite. Responsive styling with Tailwind CSS. |
| **API Client** | Frontend HTTP Service | **Not yet implemented.** | Communication service with typed request/response handling. Implementation decision between Axios and native `fetch` to be finalized. |
| **Backend** | Django 6.1.3 & DRF | **Starter skeleton present:** `config/` (settings, urls) and `core/` (models, views) initialized at root on Python 3.14.7. | Django REST Framework API providing endpoints for user authentication, restaurant and menu browsing, and meal assistance. |
| **Database** | Database Engine | **Default SQLite placeholder:** `db.sqlite3` configuration in `settings.py`. Migrations not yet run. | **MySQL Server 8.0.46** connected via Django ORM. Python driver selection (`mysqlclient` vs. `pymysql`) pending compatibility testing on Python 3.14.7. |
| **AI Assistant** | Gemini API | **Not yet integrated.** | Backend-orchestrated Google Gemini API calls for contextual meal recommendations, dietary guidance, and conversational assistance. |
| **Tool Integration**| Model Context Protocol (MCP) | **Not yet integrated:** `mcp server/` directory is currently empty. | MCP interface allowing the Gemini model to interact with backend data tools (e.g. querying food items, checking allergy restrictions). |

---

## 3. Frontend to Backend Communication (Planned)

1. **Protocol:** Asynchronous HTTP/HTTPS exchanging JSON payloads.
2. **CORS Management:**
   - The Vite development server will communicate with the Django REST API on localhost.
   - `django-cors-headers` will be configured to allow explicit local development origins.
3. **HTTP Client Decision:**
   - The team will evaluate Axios versus native `fetch` based on bundle footprint, interceptor requirements, and error handling convenience during frontend initialization.
4. **Authentication Flow:**
   - Authentication will be managed via Django backend sessions or secure tokens.
   - Sensitive tokens must not be placed in vulnerable browser `localStorage`. Secure storage patterns such as `HttpOnly`, `SameSite` cookies or in-memory access tokens will be utilized.

---

## 4. AI & Tool Integration Layer (Planned)

1. **Backend-Centric AI Orchestration:**
   - The frontend will **never** communicate directly with the Gemini API.
   - All AI interactions will be handled by authenticated Django backend endpoints (`/api/assistant/`).
   - This ensures Gemini API keys remain confidential and enables the backend to enforce rate limits, validate user inputs, and append relevant context.
2. **Model Context Protocol (MCP):**
   - The `mcp server/` folder is reserved for the MCP integration layer.
   - When implemented, MCP tools will allow the AI assistant to perform structured actions and lookups against the application data layer in a standardized manner.

---

## 5. MySQL Data Layer (Planned)

- **Database Server:** MySQL Server 8.0.46 (installed locally).
- **ORM & Migrations:** All schema management will be driven by Django ORM migrations.
- **Driver Verification:** Python 3.14 compatibility will be tested before finalizing the database driver package.
- **Core Planned Domain Entities:**
  - `User` / `UserProfile`: Authentication and user dietary profiles.
  - `Restaurant`: Vendor information and operational metadata.
  - `MenuItem`: Food catalog, categories, pricing, and ingredients.
  - `Order` / `OrderItem`: Order lifecycle, items, and totals.
  - `Conversation` / `Message`: AI chat sessions and recommendations.

---

## 6. Security Architecture

1. **Backend Isolation of Credentials:** All secrets (Gemini API keys, database credentials, Django secret key) remain exclusively in the backend runtime via environment variables (`.env`).
2. **Defensive API Design:** All incoming request bodies are validated and sanitized through Django REST Framework serializers before database persistence or external model querying.
3. **Token & Session Safety:** Token management will follow industry best practices, prioritizing protection against XSS and CSRF attacks.
4. **Transport Security & Environment Protection:** All production traffic must use HTTPS, production CORS must allow requests only from explicitly trusted origins, and environment files containing secrets, API keys, database credentials, or Django secrets must never be committed to Git.
