from fastapi import FastAPI, HTTPException, Depends, Header, status
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
import json
import sqlite3

from database import init_db, get_db
from auth import hash_password, verify_password, create_access_token, decode_access_token
from verifier import is_official_government_domain, verify_source_link
from scheme_service import match_local_schemes, search_schemes_live
from job_service import search_jobs, get_job_by_id

# Initialize SQLite database schema
init_db()

app = FastAPI(
    title="SevaSetu AI API",
    description="AI-powered Government Schemes & Jobs Assistant Backend API",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {
        "status": "online",
        "app_name": "SevaSetu AI Backend API",
        "version": "1.0.0",
        "message": "SevaSetu AI Backend Server is running successfully!",
        "interactive_docs": "http://127.0.0.1:8000/docs",
        "frontend_app": "http://localhost:5173"
    }

# ─────────────────────────────────────────────────────────
# SCHEMAS
# ─────────────────────────────────────────────────────────
class RegisterRequest(BaseModel):
    fullName: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str

class ProfileRequest(BaseModel):
    fullName: Optional[str] = ""
    age: Optional[int] = 0
    gender: Optional[str] = ""
    occupation: Optional[str] = ""
    state: Optional[str] = ""
    annualIncome: Optional[int] = 0
    category: Optional[str] = ""

class JobSearchRequest(BaseModel):
    query: Optional[str] = ""
    qualification: Optional[str] = ""
    branch: Optional[str] = ""
    location: Optional[str] = ""
    organization: Optional[str] = ""

class FavoriteRequest(BaseModel):
    item_type: str  # 'scheme' or 'job'
    item_id: str
    item_data: Dict[str, Any]

# ─────────────────────────────────────────────────────────
# AUTH DEPENDENCY
# ─────────────────────────────────────────────────────────
def get_current_user(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing or invalid authentication token")
    token = authorization.split(" ")[1]
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token")
    return payload

# ─────────────────────────────────────────────────────────
# ROUTES
# ─────────────────────────────────────────────────────────
@app.get("/api/health")
def health_check():
    return {
        "status": "online",
        "service": "SevaSetu AI",
        "version": "1.0.0"
    }

@app.post("/api/auth/register")
def register(req: RegisterRequest):
    email = req.email.lower().strip()
    if not req.fullName.strip():
        raise HTTPException(status_code=400, detail="Full Name is required")
    if not email or "@" not in email:
        raise HTTPException(status_code=400, detail="Valid email is required")
    if len(req.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters long")

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT id FROM users WHERE email = ?", (email,))
    if cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=400, detail="An account with this email already exists")

    hashed_pw = hash_password(req.password)
    cursor.execute(
        "INSERT INTO users (full_name, email, password_hash) VALUES (?, ?, ?)",
        (req.fullName.strip(), email, hashed_pw)
    )
    user_id = cursor.lastrowid
    conn.commit()
    conn.close()

    token = create_access_token({"sub": str(user_id), "email": email, "name": req.fullName.strip()})

    return {
        "message": "Registration successful",
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "fullName": req.fullName.strip(),
            "email": email
        }
    }

@app.post("/api/auth/login")
def login(req: LoginRequest):
    email = req.email.lower().strip()
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT id, full_name, password_hash FROM users WHERE email = ?", (email,))
    row = cursor.fetchone()
    conn.close()

    if not row or not verify_password(req.password, row["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    user_id = row["id"]
    full_name = row["full_name"]
    token = create_access_token({"sub": str(user_id), "email": email, "name": full_name})

    return {
        "message": "Login successful",
        "access_token": token,
        "token_type": "bearer",
        "user": {
            "id": user_id,
            "fullName": full_name,
            "email": email
        }
    }

@app.get("/api/auth/me")
def get_me(user: dict = Depends(get_current_user)):
    return {"user": user}

@app.post("/api/schemes/recommend")
def recommend_schemes(profile: ProfileRequest):
    prof_dict = profile.model_dump()
    return match_local_schemes(prof_dict)

@app.get("/api/schemes/search")
def search_schemes(q: Optional[str] = ""):
    return search_schemes_live(q)

@app.post("/api/jobs/search")
def search_jobs_endpoint(req: JobSearchRequest):
    filters = {
        "qualification": req.qualification,
        "branch": req.branch,
        "location": req.location,
        "organization": req.organization
    }
    return search_jobs(req.query, filters)

@app.get("/api/jobs/search")
def search_jobs_get_endpoint(q: Optional[str] = "", qualification: Optional[str] = "", branch: Optional[str] = "", location: Optional[str] = "", organization: Optional[str] = ""):
    filters = {
        "qualification": qualification,
        "branch": branch,
        "location": location,
        "organization": organization
    }
    return search_jobs(q, filters)

@app.get("/api/jobs/{job_id}")
def get_job_detail(job_id: str):
    job = get_job_by_id(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    return job

@app.get("/api/jobs/{job_id}/verify")
def verify_job_endpoint(job_id: str):
    job = get_job_by_id(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
    v_info = verify_source_link(job.get("notification_url", ""))
    return {
        "job_id": job_id,
        "organization": job.get("organization"),
        "official_domain": v_info.get("is_official"),
        "verification": v_info
    }

@app.get("/api/favorites")
def get_favorites(user: dict = Depends(get_current_user)):
    user_id = int(user["sub"])
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT id, item_type, item_id, item_data, created_at FROM favorites WHERE user_id = ? ORDER BY id DESC", (user_id,))
    rows = cursor.fetchall()
    conn.close()

    favorites = []
    for r in rows:
        favorites.append({
            "id": r["id"],
            "item_type": r["item_type"],
            "item_id": r["item_id"],
            "item_data": json.loads(r["item_data"]),
            "created_at": r["created_at"]
        })
    return {"favorites": favorites}

@app.post("/api/favorites")
def add_favorite(req: FavoriteRequest, user: dict = Depends(get_current_user)):
    user_id = int(user["sub"])
    conn = get_db()
    cursor = conn.cursor()
    try:
        cursor.execute(
            "INSERT INTO favorites (user_id, item_type, item_id, item_data) VALUES (?, ?, ?, ?)",
            (user_id, req.item_type, req.item_id, json.dumps(req.item_data))
        )
        fav_id = cursor.lastrowid
        conn.commit()
    except sqlite3.IntegrityError:
        conn.close()
        return {"message": "Already in favorites", "status": "existing"}
    conn.close()
    return {"message": "Saved to favorites", "id": fav_id, "status": "added"}

@app.delete("/api/favorites/{item_type}/{item_id}")
def remove_favorite(item_type: str, item_id: str, user: dict = Depends(get_current_user)):
    user_id = int(user["sub"])
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM favorites WHERE user_id = ? AND item_type = ? AND item_id = ?", (user_id, item_type, item_id))
    conn.commit()
    conn.close()
    return {"message": "Removed from favorites"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="127.0.0.1", port=8000, reload=True)
