# FoodEase

FoodEase is an AI-powered food and meal assistance web application designed to help users discover meals, manage food preferences, browse restaurants and menus, and interact with an intelligent conversational food assistant.

---

## 🛠 Technology Stack

### Frontend (Planned)
- **Framework & Language:** React with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **HTTP Client:** Implementation decision pending (Axios vs. native `fetch`)

### Backend
- **Environment:** Python 3.14.7 (current virtual environment)
- **Framework:** Django 6.1.3 (starter files initialized)
- **API Framework:** Django REST Framework (Planned)
- **CORS & Environment:** `django-cors-headers`, `python-dotenv` (Planned)

### Database
- **Installed Server:** MySQL Server 8.0.46 (installed locally)
- **Current Development Configuration:** SQLite (`db.sqlite3` placeholder in `settings.py`)
- **Planned Target:** MySQL (database driver selection between `mysqlclient` and `pymysql` pending verification with Python 3.14)

### AI & Integration (Planned)
- **LLM / AI Model:** Google Gemini API
- **Tool / Context Layer:** Model Context Protocol (MCP)

### Tooling & Environment
- **Version Control:** Git, GitHub
- **Development Environment:** Visual Studio Code, Antigravity

---

## 🚦 Current Development Status

- **Phase:** **Day 1 — Project Foundation**
- **Implemented / Initialized:**
  - Workspace inspection and environment verification.
  - Git repository initialization and `.gitignore` security rules.
  - Project documentation (`README.md`, `ARCHITECTURE.md`, `AGENTS.md`, `TASKS.md`, `DEVELOPMENT_LOG.md`).
  - Base Django starter files at root (`config/`, `core/`, `manage.py`).
  - Curated developer guidance skills in `.agents/skills/`.
- **Planned / Pending Implementation:**
  - Frontend initialization (Vite + React + TypeScript + Tailwind CSS).
  - Django REST Framework installation and configuration.
  - MySQL database connection and driver verification.
  - Gemini API and MCP integration layer.

---

## 📂 Project Structure

```text
FoodEase/
├── .agents/                 # Antigravity assistant skills and UI guidelines (Existing)
├── backend/                 # Directory structure for future backend packaging (Existing, currently empty)
├── config/                  # Django project configuration (Existing starter files)
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
├── core/                    # Core Django application (Existing starter app)
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── tests.py
│   └── views.py
├── docs/                    # Documentation directory (Existing, currently empty)
├── frontend/                # Frontend directory (Existing, folder structure only; build uninitialized)
│   └── src/                 # Empty subdirectories for planned feature architecture
├── mcp server/              # Directory reserved for MCP server implementation (Existing, currently empty)
├── venv/                    # Python 3.14.7 virtual environment (Existing, ignored by Git)
├── .gitignore               # Version control ignore configuration (Existing)
├── AGENTS.md                # Project development rules and guidelines (Existing)
├── ARCHITECTURE.md          # System architecture specification (Existing)
├── DEVELOPMENT_LOG.md       # Development progress log (Existing)
├── manage.py                # Django management script (Existing)
├── README.md                # Project overview and setup guide (Existing)
├── skills-lock.json         # Agent skills lockfile (Existing)
└── TASKS.md                 # Development tasks tracking (Existing)
```

---

## 🚀 Setup & Installation Instructions

> [!NOTE]
> Steps not yet configured in the workspace are explicitly tagged with **[PLANNED]**.

### 1. Prerequisites
- Python 3.14.7 (configured in local `venv/`)
- Node.js (v24+) and npm (v11+)
- MySQL Server 8.0.46 (installed locally)

### 2. Backend Setup
1. **Activate the Virtual Environment:**
   ```powershell
   # Windows PowerShell:
   .\venv\Scripts\Activate.ps1
   ```
2. **Install Backend Dependencies:** *[PLANNED]*
   ```powershell
   # Exact MySQL driver and packages will be installed once verified with Python 3.14:
   pip install django djangorestframework django-cors-headers python-dotenv
   ```
3. **Configure Environment Variables:** *[PLANNED]*
   Create a `.env` file at the root to store Django `SECRET_KEY` and MySQL credentials.
4. **Configure MySQL Database:** *[PLANNED]*
   Update `DATABASES` in `config/settings.py` once the driver is installed.
5. **Run Database Migrations:** *[PLANNED]*
   ```powershell
   python manage.py migrate
   ```
6. **Run Development Server:**
   ```powershell
   python manage.py runserver
   ```

### 3. Frontend Setup *[PLANNED]*
1. **Initialize & Install Frontend:** *[PLANNED]*
   ```powershell
   cd frontend
   npm install
   ```
2. **Start Frontend Dev Server:** *[PLANNED]*
   ```powershell
   npm run dev
   ```

---

## 🔒 Security Principles

- **Zero Secret Exposure:** Never commit `.env` files, API keys, passwords, or database credentials.
- **Backend-Only Credentials:** Google Gemini API keys and database credentials reside strictly on the backend.
- **Secure Authentication:** User authentication will rely on secure mechanisms (such as `HttpOnly` cookies or memory-stored session tokens) rather than unhardened storage for sensitive credentials.
