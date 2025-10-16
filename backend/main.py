from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import numpy as np
import pickle
from pathlib import Path


class PredictRequest(BaseModel):
    squareFoot: float = Field(..., gt=0)
    bedrooms: float = Field(..., gt=0)
    bathrooms: float = Field(..., gt=0)
    yearBuilt: float = Field(..., ge=1800)
    lotSize: float = Field(..., gt=0)
    garageSize: float = Field(..., ge=0)
    neighborhoodQuality: float = Field(..., ge=1, le=10)


class PredictResponse(BaseModel):
    price: float


app = FastAPI(title="House Price Prediction API", version="1.0.0")

# Enable permissive CORS for local development; adjust origins for production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "regressor.pkl"
SCALER_PATH = BASE_DIR / "scaler.pkl"

_model = None
_scaler = None


def _load_pickle(path: Path):
    with open(path, "rb") as f:
        return pickle.load(f)


@app.on_event("startup")
def load_artifacts() -> None:
    global _model, _scaler
    if not MODEL_PATH.exists():
        raise RuntimeError(f"Model file not found at {MODEL_PATH}")
    _model = _load_pickle(MODEL_PATH)
    if SCALER_PATH.exists():
        _scaler = _load_pickle(SCALER_PATH)


@app.get("/health")
def health() -> dict:
    return {"status": "ok"}


@app.post("/predict", response_model=PredictResponse)
def predict(req: PredictRequest) -> PredictResponse:
    if _model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")

    # Order of features must match training
    features = np.array([
        [
            req.squareFoot,
            req.bedrooms,
            req.bathrooms,
            req.yearBuilt,
            req.lotSize,
            req.garageSize,
            req.neighborhoodQuality,
        ]
    ], dtype=float)

    if _scaler is not None:
        try:
            features = _scaler.transform(features)
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Scaling failed: {e}")

    try:
        pred = _model.predict(features)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {e}")

    price_value = float(pred[0])
    return PredictResponse(price=price_value)


