
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="FacturePro API",
    description="Serveur de gestion de factures",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"]
)

@app.get("/")
def accueil():
    return {
        "application": "FacturePro",
        "message": "Le serveur fonctionne correctement",
        "status": "actif"
    }

@app.get("/health")
def verification():
    return {"status": "ok"}
