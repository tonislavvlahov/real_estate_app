# Real Estate Platform

A web application for browsing and searching property listings with an interactive map, filters, and statistics.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Frontend | HTML, CSS, JavaScript |
| Maps | Leaflet.js + OpenStreetMap |

---

## Project Structure

| Path | Description |
|------|-------------|
| `backend/server.js` | Express server, MongoDB connection, API endpoints |
| `backend/package.json` | Dependencies |
| `frontend/index.html` | Main page |
| `frontend/script.js` | Logic, fetch requests, map rendering |
| `frontend/style.css` | Styles |

---

## Getting Started

### Requirements
- Node.js v18+
- MongoDB (local)
- VS Code + Live Server extension

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/real_estate_app.git
cd real_estate_app
```

### 2. Start the backend
```bash
cd backend
npm install
node server.js
```

Expected output:
Connected to MongoDB Server running on http://localhost:4000

### 3. Start the frontend
Open `frontend/index.html` with **Live Server** in VS Code.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/listings` | Get all listings |
| GET | `/search?minPrice=&maxPrice=&rooms=` | Filter by price and rooms |
| GET | `/near?lng=&lat=` | Listings within 5km radius |
| GET | `/stats` | Statistics grouped by property type |

---

## Database

- **Database:** `real_estate`
- **Collection:** `listings`

Sample document:
```json
{
  "title": "Three-room apartment Lozenets",
  "type": "apartment",
  "price": 150000,
  "rooms": 3,
  "address": "15 Vitosha St, Sofia",
  "location": {
    "type": "Point",
    "coordinates": [23.3219, 42.6977]
  }
}
```

> **Note:** The `/near` endpoint requires a 2dsphere index:
> ```
> db.listings.createIndex({ location: "2dsphere" })
> ```

---

## Configuration

| Parameter | Value |
|-----------|-------|
| Backend port | `4000` |
| MongoDB URL | `mongodb://localhost:27017` |
| API base URL | `http://localhost:4000` |

---

## License

MIT
