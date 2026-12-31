from fastapi import FastAPI
from app.routers import incident


app = FastAPI(
    title="Infrastructure Operations Copilot",
    version="0.1.0",
)

app.include_router(incident.router)

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "infrastructure-operations-copilot",
    }