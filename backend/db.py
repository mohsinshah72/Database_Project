# backend/db.py

import sqlite3
import os

DATABASE = 'ecommerce.db'

def get_db():
    db = sqlite3.connect(DATABASE)
    db.row_factory = sqlite3.Row
    return db

def init_db():
    if not os.path.exists(DATABASE):
        db = get_db()
        with open('schema.sql', 'r') as f:
            db.executescript(f.read())
        db.commit()
        print('Database initialized successfully!')
    else:
        print('Database already exists.')