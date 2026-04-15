const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

let db;

//Свързване към MongoDB + стартиране на сървъра
async function start() {
  try {
    await client.connect();
    db = client.db("real_estate");
    console.log("✅ Connected to MongoDB");

    // Сървърът тръгва САМО след успешна връзка с БД
    app.listen(4000, () => {
      console.log("🚀 Server running on http://localhost:4000");
    });
  } catch (err) {
    console.error("❌ DB ERROR:", err);
    process.exit(1); // Спира процеса ако БД не е достъпна
  }
}

start();

// ─────────────────────────────────────────
// ROUTES
// ─────────────────────────────────────────

app.get("/", (req, res) => {
  res.send("Real Estate API is running 🚀");
});

//Всички listings
app.get("/listings", async (req, res) => {
  try {
    const data = await db.collection("listings").find().toArray();
    res.json(data);
  } catch (err) {
    console.error("❌ /listings error:", err);
    res.status(500).json({ error: "Failed to fetch listings" });
  }
});

//Филтър по цена и брой стаи
app.get("/search", async (req, res) => {
  try {
    const { minPrice, maxPrice, rooms } = req.query;

    let query = {};

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (rooms) {
      query.rooms = Number(rooms);
    }

    const data = await db.collection("listings").find(query).toArray();
    res.json(data);
  } catch (err) {
    console.error("❌ /search error:", err);
    res.status(500).json({ error: "Search failed" });
  }
});

//Гео търсене (изисква 2dsphere индекс върху полето location)
app.get("/near", async (req, res) => {
  try {
    const { lng, lat } = req.query;

    if (!lng || !lat) {
      return res.status(400).json({ error: "lng and lat are required" });
    }

    const data = await db.collection("listings").find({
      location: {
        $near: {
          $geometry: {
            type: "Point",
            coordinates: [Number(lng), Number(lat)]
          },
          $maxDistance: 5000
        }
      }
    }).toArray();

    res.json(data);
  } catch (err) {
    console.error("❌ /near error:", err);
    res.status(500).json({ error: "Geo search failed. Make sure a 2dsphere index exists on 'location'." });
  }
});

//Статистики по тип имот
app.get("/stats", async (req, res) => {
  try {
    const data = await db.collection("listings").aggregate([
      {
        $group: {
          _id: "$type",
          avgPrice: { $avg: "$price" },
          count: { $sum: 1 }
        }
      },
      { $sort: { avgPrice: -1 } }
    ]).toArray();

    res.json(data);
  } catch (err) {
    console.error("❌ /stats error:", err);
    res.status(500).json({ error: "Stats aggregation failed" });
  }
});