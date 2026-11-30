import os
from pathlib import Path

from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

load_dotenv(Path(__file__).resolve().parents[2] / ".env", encoding="utf-8-sig")

database_url = os.getenv("DATABASE_URL") or ""
if not database_url and os.getenv("APP_ENV", "development") == "development":
    database_url = "postgresql+psycopg://node0:node0-local@127.0.0.1:55432/node0"
if not database_url:
    raise RuntimeError("DATABASE_URL is required outside development")
if database_url.startswith(("postgresql://", "postgres://")):
    database_url = "postgresql+psycopg://" + database_url.split("://", 1)[1]

engine = create_engine(database_url, pool_pre_ping=True, connect_args={"connect_timeout": 5})
Session = sessionmaker(engine)
