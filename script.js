let map;
let marker;

document.addEventListener("DOMContentLoaded", () => {
    initMap();

    const sections = document.querySelectorAll(".info-section");
    window.showSection = (sectionId) => {
        sections.forEach((section) => {
            if (section.id === sectionId) {
                section.classList.remove("hidden");
                section.classList.add("visible");
                section.scrollIntoView({ behavior: "smooth" });
            } else {
                section.classList.remove("visible");
                section.classList.add("hidden");
            }
        });
    };
});

function initMap() {
    const mapContainer = document.getElementById("map");
    if (!mapContainer) {
        console.error("Контейнер карты не найден.");
        return;
    }

    map = L.map('map', {
        center: [56.838, 60.605],
        zoom: 13,
        attributionControl: false
    });

    L.control.attribution({
        prefix: false
    }).addTo(map);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '<a href="https://leafletjs.com/">leaflet </a>Map data © <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
    }).addTo(map);

}

// Показ ресторана или музея на карте
window.showOnMap = (lat, lng, title) => {
    const mapSection = document.getElementById("map-section");
    mapSection.classList.remove("hidden");
    mapSection.scrollIntoView({ behavior: "smooth" });

    const position = [lat, lng];
    if (marker) map.removeLayer(marker);
    marker = L.marker(position).addTo(map).bindPopup(`<b>${title}</b>`).openPopup();
    map.setView(position, 15);

    // Перерисовка карты для корректного отображения
    setTimeout(() => {
        map.invalidateSize();
    }, 300);
};
