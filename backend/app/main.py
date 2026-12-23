from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.venture import router as venture_router

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Welcome to AI Startup Validator"
    }


app.include_router(
    venture_router,
    prefix="/api/venture"
)