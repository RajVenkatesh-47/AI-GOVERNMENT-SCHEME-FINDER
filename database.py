import sqlite3
import os
import json
from datetime import datetime

DB_PATH = os.path.join(os.path.dirname(__file__), "sevasetu.db")

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # Users table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    # Favorites table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS favorites (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        item_type TEXT NOT NULL, -- 'scheme' or 'job'
        item_id TEXT NOT NULL,
        item_data TEXT NOT NULL, -- JSON string
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id),
        UNIQUE(user_id, item_type, item_id)
    )
    """)

    # Verification logs table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS verification_logs (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        url TEXT NOT NULL,
        domain TEXT NOT NULL,
        is_official INTEGER NOT NULL,
        reason TEXT,
        verified_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """)

    # Jobs cache table
    cursor.execute("""
    CREATE TABLE IF NOT EXISTS jobs (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        organization TEXT NOT NULL,
        department TEXT,
        location TEXT,
        qualification TEXT,
        branch TEXT,
        experience TEXT,
        age_limit TEXT,
        salary TEXT,
        vacancies INTEGER,
        start_date TEXT,
        deadline TEXT,
        selection_process TEXT,
        application_fee TEXT,
        required_documents TEXT,
        notification_url TEXT,
        application_url TEXT,
        official_website TEXT,
        is_verified INTEGER DEFAULT 1,
        last_verified TEXT,
        raw_json TEXT
    )
    """)

    conn.commit()
    conn.close()

if __name__ == "__main__":
    init_db()
    print("Database initialized successfully.")
