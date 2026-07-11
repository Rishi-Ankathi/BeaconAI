# 🔦 BeaconAI

> Intelligent welfare scheme discovery & guidance, powered by AI.

BeaconAI helps users discover and understand government welfare schemes through natural-language search and AI-powered Q&A.

---

## 📁 Project Structure

```
BeaconAI/
├── backend/                   # FastAPI Python backend
│   ├── app/
│   │   ├── main.py            # FastAPI app entry point
│   │   ├── core/
│   │   │   ├── config.py      # Pydantic-settings (reads .env)
│   │   │   └── gemini_client.py
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── router.py  # Root v1 router
│   │   │       └── endpoints/
│   │   │           ├── schemes.py
│   │   │           ├── search.py
│   │   │           └── chat.py
│   │   ├── models/
│   │   │   └── scheme.py      # Pydantic domain models
│   │   └── services/
│   │       ├── schemes_service.py
│   │       ├── search_service.py
│   │       └── chat_service.py
│   ├── requirements.txt
│   ├── requirements-dev.txt
│   └── .env.example
│
├── frontend/                  # Vite + React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/             # Page-level components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── lib/
│   │   │   └── apiClient.ts   # Typed fetch wrapper
│   │   ├── types/
│   │   │   └── index.ts       # Shared TypeScript types
│   │   ├── App.tsx
│   │   └── index.css          # Tailwind + design system tokens
│   ├── vite.config.ts
│   └── .env.example
│
└── data/
    ├── schemes.json           # Welfare schemes dataset
    └── schema/
        └── schemes.schema.json  # JSON Schema (draft-07)
```

---

## 🚀 Getting Started

### Prerequisites

| Tool | Version |
|------|---------|
| Python | 3.11+ |
| Node.js | 18+ |
| npm | 9+ |
| Gemini API Key | — |

---

### 1. Clone the repository

```bash
git clone https://github.com/Rishi-Ankathi/BeaconAI.git
cd BeaconAI
```

---

### 2. Backend setup

```bash
cd backend

# Create and activate a virtual environment
python -m venv .venv

# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Configure environment variables
cp .env.example .env
# Edit .env and set GEMINI_API_KEY and any other values

# Start the dev server
uvicorn app.main:app --reload --port 8000
```

The API will be available at:
- **Docs (Swagger):** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc
- **Health check:** http://localhost:8000/health

---

### 3. Frontend setup

```bash
cd frontend

# Install dependencies
npm install

# Configure environment variables
cp .env.example .env.local
# Edit .env.local if you changed the backend port

# Start the dev server
npm run dev
```

The React app will be available at **http://localhost:3000**.

> The Vite dev server proxies all `/api` requests to `http://localhost:8000`, so no CORS issues during development.

---

### 4. Data

The scheme dataset lives in `data/schemes.json`. It follows the JSON Schema at `data/schema/schemes.schema.json`.

To add more schemes, append objects to the `schemes` array matching the schema.

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

| Variable | Default | Description |
|----------|---------|-------------|
| `GEMINI_API_KEY` | — | **Required.** Your Gemini API key |
| `GEMINI_MODEL` | `gemini-2.5-flash` | Model to use for chat |
| `GEMINI_TEMPERATURE` | `0.7` | Response randomness |
| `GEMINI_MAX_TOKENS` | `2048` | Max response tokens |
| `ALLOWED_ORIGINS` | `["http://localhost:3000"]` | CORS allow-list |
| `ENV` | `development` | `development` or `production` |
| `DATA_DIR` | `../data` | Path to the data directory |

### Frontend (`frontend/.env.local`)

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | `http://localhost:8000/api/v1` | Backend API base URL |

---

## 🧩 API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health` | Liveness probe |
| `GET` | `/api/v1/schemes/` | List all schemes |
| `GET` | `/api/v1/schemes/{id}` | Get scheme by ID |
| `GET` | `/api/v1/search/?q=&category=&state=` | Search/filter schemes |
| `POST` | `/api/v1/chat/` | AI chat (Q&A) |

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS |
| Backend | FastAPI, Python 3.11+, Uvicorn |
| AI | Gemini API |
| Data | JSON dataset with JSON Schema validation |

---

## 📄 License

MIT © BeaconAI
