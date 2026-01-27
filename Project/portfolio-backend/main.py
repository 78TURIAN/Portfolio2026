from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import items
import httpx

app = FastAPI(title="Portfolio Backend", version="0.1.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(items.router, prefix="/api", tags=["items"])


@app.get("/")
def read_root():
    return {"message": "Welcome to Portfolio API"}

@app.get("/chat")
async def chat():
    """Récupère une image de chat aléatoire depuis cataas.com"""
    # Retourne simplement l'URL car cataas génère toujours une nouvelle image
    return {
        "status": "success",
        "cat": f"https://cataas.com/cat?t={__import__('time').time()}"
    }


@app.get("/health")
def health_check():
    return {"status": "ok"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
