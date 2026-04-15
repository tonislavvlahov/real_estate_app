const API = "http://localhost:4000";

let map;
let markers = [];

//INIT MAP
function initMap() {
  map = L.map("map").setView([42.6977, 23.3219], 12); // Sofia

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap"
  }).addTo(map);
}

//CLEAR OLD MARKERS
function clearMarkers() {
  markers.forEach(m => map.removeLayer(m));
  markers = [];
}

//DISPLAY LIST + MARKERS
function display(data) {
  const list = document.getElementById("results");
  list.innerHTML = "";

  clearMarkers();

  data.forEach(item => {
    // LIST
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${item.title}</strong><br>
      💰 ${item.price} €<br>
      🏠 ${item.type}, ${item.rooms} rooms<br>
      📍 ${item.address}
    `;
    list.appendChild(li);

    // MAP MARKER
    if (item.location && item.location.coordinates) {
      const [lng, lat] = item.location.coordinates;

      const marker = L.marker([lat, lng])
        .addTo(map)
        .bindPopup(`
          <b>${item.title}</b><br>
          💰 ${item.price} €<br>
          🏠 ${item.type}<br>
          📍 ${item.address}
        `);

      markers.push(marker);
    }
  });
}

//LOAD ALL LISTINGS
async function loadListings() {
  const res = await fetch(`${API}/listings`);
  const data = await res.json();
  display(data);
}

//SEARCH FILTERS
async function search() {
  const min = document.getElementById("minPrice").value;
  const max = document.getElementById("maxPrice").value;
  const rooms = document.getElementById("rooms").value;

  const res = await fetch(
    `${API}/search?minPrice=${min}&maxPrice=${max}&rooms=${rooms}`
  );

  const data = await res.json();
  display(data);
}

//NEARBY SEARCH (GPS)
async function findNearby() {
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const lng = pos.coords.longitude;
    const lat = pos.coords.latitude;

    const res = await fetch(`${API}/near?lng=${lng}&lat=${lat}`);
    const data = await res.json();

    display(data);

    // move map to user
    map.setView([lat, lng], 13);
  });
}

//AGGREGATION / STATISTICS
async function loadStats() {
  const res = await fetch(`${API}/stats`);
  const data = await res.json();

  const statsDiv = document.getElementById("stats");
  statsDiv.innerHTML = "<h3>📊 Market Statistics</h3>";

  data.forEach(item => {
    const div = document.createElement("div");

    div.style.background = "#f1f1f1";
    div.style.padding = "10px";
    div.style.margin = "8px 0";
    div.style.borderRadius = "8px";

    div.innerHTML = `
      🏠 Type: <b>${item._id}</b><br>
      💰 Average Price: <b>${Math.round(item.avgPrice)} €</b><br>
      📦 Count: <b>${item.count}</b>
    `;

    statsDiv.appendChild(div);
  });
}

//START APP
window.onload = () => {
  initMap();
  loadListings();
};