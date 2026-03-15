import L from "leaflet";
import { parsePoint } from "./geomParser";

// Zoom đến và highlight trạm trên map
export function zoomToStation(map, data, stationName) {
  const HIGHLIGHT_CIRCLE_RADIUS_M = 50;    // 50 mét
  const POPUP_OPEN_DELAY_MS = 500;
  const HIGHLIGHT_DURATION_MS = 3000;      // highlight 3 giây rồi tắt
  const STATION_ZOOM_LEVEL = 17;

  if (!map || !data) return;
  
  const station = data.bus_stations.find(s => s.name === stationName);
  if (!station) return;
  
  const coords = parsePoint(station.geom);
  if (!coords) return;
  
  // Zoom đến trạm với animation
  map.setView(coords, STATION_ZOOM_LEVEL, { animate: true, duration: 1 });
  
  // Highlight trạm bằng circle
  const circle = L.circle(coords, {
    color: '#FF4500',
    fillColor: '#FF6347',
    fillOpacity: 0.3,
    radius: HIGHLIGHT_CIRCLE_RADIUS_M
  }).addTo(map);
  
  // Tìm và mở popup của trạm
  map.eachLayer((layer) => {
    if (layer instanceof L.Marker) {
      const popupContent = layer.getPopup()?.getContent();
      if (popupContent && popupContent.includes(station.code)) {
        setTimeout(() => layer.openPopup(), POPUP_OPEN_DELAY_MS);
      }
    }
  });
  
  // Xóa circle sau 3 giây
  setTimeout(() => map.removeLayer(circle), HIGHLIGHT_DURATION_MS);
}


// Render các trạm lên map
export function renderStations(map, stations, icon) {
  stations.forEach((station) => {
    const coords = parsePoint(station.geom);
    if (coords) {
      L.marker(coords, { icon })
        .addTo(map)
        .bindPopup(
          `<strong>ID:</strong> ${station.id} <br> <strong>Name</strong>: ${station.name} <br> <strong>Code</strong>: ${station.code}`
        );
    }
  });
}


// Render các tuyến xe bus lên map
export function renderRoutes(map, routes, parseLine) {
  routes.forEach((route) => {
    const lineCoords = parseLine(route.geom);
    if (lineCoords.length) {
      const color = route.direction === "go" ? "#1E90FF" : "#FF4500";
      
      const polyline = L.polyline(lineCoords, {
        color,
        weight: 6,
        opacity: 0.8,
      }).addTo(map);

      polyline.bindPopup(
        `<strong>Name</strong>: ${route.name} - <strong>Route Code</strong>: ${route.route_code}`
      );
    }
  });
}