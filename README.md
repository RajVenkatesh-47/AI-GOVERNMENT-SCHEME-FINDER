# SevaSetu AI

> **AI-powered Government Schemes & Jobs Assistant**

SevaSetu AI is an integrated portal that assists citizens in discovering official Central & State Government Schemes (**SevaSetu Yojana**) and Government Job Recruitment Opportunities (**SevaSetu Naukri**), complete with verified official application links.

---

## Key Features

- **Secure JWT Authentication**: Password hashing (`bcrypt`), user registration, secure login, and session persistence.
- **Service Module Selection Hub**: Clean entry interface to choose between **SevaSetu Yojana** (Scheme Finder) and **SevaSetu Naukri** (Job Finder).
- **SevaSetu Yojana (Government Scheme Finder)**:
  - Personalized profile matching (Age, Gender, Occupation, Income, State, Category).
  - Search eligibility across 100+ schemes with instant feedback.
  - Live AI & web search integration for official government scheme updates.
- **SevaSetu Naukri (Government Job Finder)**:
  - Natural language search (e.g., *"B.Tech CSE government jobs for freshers"*).
  - Filter by Qualification, Branch, State/Location, Organization, and Deadline.
  - Mandatory 8-step verification pipeline to reject unofficial aggregators (LinkedIn, Indeed, Naukri, Glassdoor, blogs).
  - Verification badges: `✓ Official Source Verified`, `⚠ Verification Pending`, `✕ Official Source Not Verified`.
  - Application deadline tracking and expired job filters.
- **Official Domain Validation**: Centralized `is_official_government_domain()` engine prioritizing `.gov.in`, `.nic.in`, and official government portal allowlists.
- **Saved Items**: Bookmark government schemes and job recruitment opportunities for quick access.

---

## Tech Stack & Architecture

- **Frontend**: React 19, Vite, TailwindCSS v3.4, Lucide React icons.
- **Backend API**: Python 3.13 FastAPI server (`server.py`).
- **Database**: SQLite (`sevasetu.db`) with tables for `users`, `favorites`, `jobs`, and `verification_logs`.
- **Authentication**: Passlib (`bcrypt`) password hashing and PyJWT token validation.
- **AI & Web Search**: Gemini AI API (`google-generativeai`) & verification algorithms.

---

## Installation & Setup Guide

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)

### 1. Environment Setup
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Fill in your API keys in `.env`:
```env
GEMINI_API_KEY=your_gemini_api_key
SEARCH_API_KEY=your_search_api_key
JWT_SECRET=your_jwt_secret_key
DATABASE_URL=sqlite:///sevasetu.db
```

### 2. Backend Setup & Run
Install Python dependencies (if needed) and run the FastAPI server:
```bash
pip install fastapi uvicorn passlib bcrypt pyjwt python-jose httpx requests pydantic
python server.py
```
*The FastAPI backend will start at `http://127.0.0.1:8000`.*

### 3. Frontend Setup & Run
Install Node dependencies and start Vite dev server:
```bash
npm install
npm run dev
```
*The React app will start at `http://localhost:5173` with proxy set up for `/api` requests.*

---

## API Endpoints Summary

### Authentication
- `POST /api/auth/register`: Register new account with hashed password.
- `POST /api/auth/login`: Login & receive JWT access token.
- `GET /api/auth/me`: Get current authenticated user details.

### SevaSetu Yojana (Schemes)
- `POST /api/schemes/recommend`: Get matched schemes for user profile.
- `GET /api/schemes/search`: Search schemes with query text.

### SevaSetu Naukri (Jobs)
- `POST /api/jobs/search`: Natural language job search with filters.
- `GET /api/jobs/{job_id}`: Get full job details and notification links.
- `GET /api/jobs/{job_id}/verify`: Check official domain verification status.

### Favorites
- `GET /api/favorites`: List user saved schemes and jobs.
- `POST /api/favorites`: Save item to user favorites.
- `DELETE /api/favorites/{item_type}/{item_id}`: Remove item from saved.

### Health
- `GET /api/health`: System health status check.

---

## Official Source Verification Architecture

```
User Query
   ↓
AI Natural Language Processing
   ↓
Search Government Portals (.gov.in, .nic.in)
   ↓
Identify Organization & Official Domain (is_official_government_domain)
   ↓
Verify Official Recruitment Notification & Application URL
   ↓
Check Application Deadline & Expiry
   ↓
Display Verified Job with Badge (✓ Official Source Verified)
```

---

## License

MIT License. Designed for public citizen welfare.
