## House Price Prediction

End-to-end project with a FastAPI backend serving a trained scikit-learn model and a modern React (Vite + TypeScript + Tailwind) frontend.

### Project Structure

- `backend/`: FastAPI server, model/scaler `.pkl` files
- `frontend/`: React app (Vite), UI components, Tailwind config

### Prerequisites

- Python 3.10+
- Node.js 18+ and npm (or Bun)

### Quickstart

1) Backend

```bash
cd backend
python -m venv .venv
. .venv/Scripts/activate  # Windows PowerShell: .venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

The API will be available at `http://localhost:8000` and docs at `http://localhost:8000/docs`.

2) Frontend

```bash
cd frontend
npm install
npm run dev
```

The app will be available at the URL printed by Vite (typically `http://localhost:5173`).

### Environment Variables

No required environment variables by default. If you deploy the backend elsewhere, update the frontend API base URL in `frontend/src/lib/config.ts`.

### Building for Production

- Backend: use a production ASGI server (e.g., `uvicorn` or `gunicorn` with `uvicorn.workers.UvicornWorker`).
- Frontend: `npm run build`, then serve `frontend/dist` with your static host or reverse-proxy to the backend.

### Models

Pickle files `regressor.pkl` and `scaler.pkl` are stored under `backend/` for the API and mirrored under `frontend/public/models/` for client-side demos.

### License



