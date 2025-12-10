
# Combined MERN YouTube Clone

This archive contains:
- backend/ (your uploaded backend)
- frontend/ (YouTube-like React frontend built with Vite)

## Quick start

1. Backend
```
cd backend
npm install
# ensure .env (MONGO_URI, JWT_SECRET)
node seed.js   # or npm run seed if provided
npm run dev    # or node server.js
```

2. Frontend
```
cd frontend
npm install
# optional: set VITE_API_URL in .env to your backend URL (default http://localhost:5000/api)
npm run dev
```

Open http://localhost:3000

