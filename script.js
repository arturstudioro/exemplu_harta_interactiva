// Inițializează harta centrată pe România
const harta = L.map('harta').setView([45.9432, 24.9668], 7);

// Adaugă tiles de la OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(harta);

// Primul spital de test
const spital1 = {
    nume: "Spitalul Județean Timișoara",
    lat: 45.73712324682139,
    lng: 21.24170938170415,
    info: "spital test"
};

// Creează pin-ul pe hartă
const marker = L.marker([spital1.lat, spital1.lng]).addTo(harta);

// Adaugă popup când dai click
marker.bindPopup(`
    <b>${spital1.nume}</b><br>
    Info: ${spital1.info}
`);