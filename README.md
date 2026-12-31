# SmartBazaar
 
Multi-vendor local grocery marketplace — MERN stack.
 
## Structure
 
The repo is split into two top-level folders, one per process — each with its own dependencies, config, and lifecycle:
 
- `server/` — Express API
- `client/` — React (Vite) frontend
 
## Run locally
  
Terminal 1 — API (port 5000):
cd server && npm install && npm run dev
 
Terminal 2 — Client (port 5173):
cd client && npm install && npm run dev
 
Open http://localhost:5173 — Home page should show API status ok.
 
### API
```bash
cd server && npm install && npm run dev
```
Requires MongoDB running (or Atlas reachable)
Requires server/.env with valid MONGODB_URI
Server will not start if DB connection fails

## Environment setup
 
### Server
 
cp server/.env.example server/.env
# Edit server/.env — set MONGODB_URI to your local or Atlas connection string
 
### Client
 
cp client/.env.example client/.env
# Default VITE_API_URL=http://localhost:5000

Health check: GET http://localhost:5000/health
Response includes `db: connected` when MongoDB is reachable.