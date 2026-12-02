from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app import models
from app.database import Base, engine
from app.routers import auth, produtos

from app.config import settings

app = FastAPI(title="My Profit API", version="0.1.0")
Base.metadata.create_all(bind=engine)
app.include_router(auth.router)
app.include_router(produtos.router)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins_lista,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/saude")
def saude():
    return {"status": "ok"}
