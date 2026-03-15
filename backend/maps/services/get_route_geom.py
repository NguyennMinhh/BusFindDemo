import requests
OSRM_BASE_URL = "http://router.project-osrm.org"

def get_route_geom(lat1, lon1, lat2, lon2):
    url = f"{OSRM_BASE_URL}/route/v1/foot/{lon1},{lat1};{lon2},{lat2}?overview=full&geometries=geojson"
    try:
        response = requests.get(url, timeout=10)
        response.raise_for_status()  # raise nếu status 4xx/5xx
        data = response.json()
    except requests.RequestException:
        return None  # caller đã handle None rồi

    if not data.get("routes"):
        return None

    route = data["routes"][0]
    return {
        "distance": route["distance"],
        "duration": route["duration"],
        "geometry": route["geometry"],  # LineString GeoJSON
    }
