# 🏠 Real Estate Platform

Уеб приложение за преглед и търсене на имоти с интерактивна карта, филтри и статистики.

---

## 📸 Технологии

| Слой | Технология |
|------|-----------|
| Backend | Node.js, Express.js |
| Database | MongoDB |
| Frontend | HTML, CSS, JavaScript |
| Maps | Leaflet.js + OpenStreetMap |

---

## 📁 Структура

```
real_estate_app/
├── backend/
│   ├── server.js        # Express сървър + MongoDB + API endpoints
│   └── package.json
└── frontend/
    ├── index.html       # Главна страница
    ├── script.js        # Логика, fetch заявки, карта
    └── style.css        # Стилове
```

---

## ⚙️ Инсталация

### Изисквания
- Node.js v18+
- MongoDB (локално)
- VS Code + Live Server разширение

### 1. Клониране
```bash
git clone https://github.com/YOUR_USERNAME/real_estate_app.git
cd real_estate_app
```

### 2. Стартиране на бекенда
```bash
cd backend
npm install
node server.js
```

Трябва да видиш:
```
✅ Connected to MongoDB
🚀 Server running on http://localhost:4000
```

### 3. Стартиране на фронтенда
Отвори `frontend/index.html` с **Live Server** в VS Code.

---

## 🔌 API Endpoints

| Метод | Endpoint | Описание |
|-------|----------|----------|
| GET | `/listings` | Всички имоти |
| GET | `/search?minPrice=&maxPrice=&rooms=` | Филтър по цена и стаи |
| GET | `/near?lng=&lat=` | Имоти в радиус 5km |
| GET | `/stats` | Статистики по тип имот |

---

## 🗄️ База данни

- **База:** `real_estate`
- **Колекция:** `listings`

Примерен документ:
```json
{
  "title": "Тристаен апартамент Лозенец",
  "type": "apartment",
  "price": 150000,
  "rooms": 3,
  "address": "ул. Витоша 15, София",
  "location": {
    "type": "Point",
    "coordinates": [23.3219, 42.6977]
  }
}
```

> ⚠️ За да работи `/near`, създай 2dsphere индекс:
> ```
> db.listings.createIndex({ location: "2dsphere" })
> ```

---

## 🌐 Конфигурация

| Параметър | Стойност |
|-----------|----------|
| Backend порт | `4000` |
| MongoDB URL | `mongodb://localhost:27017` |
| API URL (frontend) | `http://localhost:4000` |

---

## 📄 Лиценз

MIT
