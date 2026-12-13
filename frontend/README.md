# House Rental frontend

React + Material UI client for the rental backend.

## Run

1. Start the backend (`npm run dev` in `backend/`, port 8000). Its `.env` needs `JWT_SECRET`.
2. In this folder:

```bash
npm install
npm run dev
```

Open http://localhost:5173. Needs Node.js 22.12 or newer.

If the API is not on `http://localhost:8000/api`, copy `.env.example` to `.env` and change `VITE_API_URL`.
