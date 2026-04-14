# Garuda Lens

Garuda Lens is an open-source satellite land-use change detection platform built with a FastAPI geospatial backend and a Next.js frontend.

## Stack

- Frontend: Next.js, TypeScript, Tailwind CSS, React Leaflet, Recharts, Zustand, Shadcn-style UI
- Backend: FastAPI, Rasterio, NumPy, GeoPandas, OpenCV, PyProj, Shapely, pystac-client, planetary-computer
- Data: Sentinel-2 L2A imagery from Microsoft Planetary Computer
- Tiles: OpenStreetMap
- AI insights: Groq chat completions

## Run

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Create `backend/.env` and `frontend/.env.local` from the example files before starting.
