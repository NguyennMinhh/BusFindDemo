# BÁO CÁO ĐỒ ÁN CHUYÊN NGÀNH

---

<div align="center">

## TRƯỜNG ĐẠI HỌC [TÊN TRƯỜNG]
### KHOA [TÊN KHOA]

---

# ĐỒ ÁN CHUYÊN NGÀNH

## XÂY DỰNG HỆ THỐNG WEBGIS HỖ TRỢ TÌM ĐƯỜNG XE BUÝT THÔNG MINH TẠI HÀ NỘI

---

**Sinh viên thực hiện:** [Họ và tên]

**Mã số sinh viên:** [MSSV]

**Lớp:** [Tên lớp]

**Giáo viên hướng dẫn:** [Họ và tên GVHD]

**Năm học:** 2025 - 2026

---

**GitHub:** [https://github.com/NguyennMinhh/WebGIS-BusRouting](https://github.com/NguyennMinhh/WebGIS-BusRouting)

</div>

---

## MỤC LỤC

- [Chương 1: Tổng quan đề tài](#chương-1-tổng-quan-đề-tài)
- [Chương 2: Cơ sở lý thuyết và công nghệ sử dụng](#chương-2-cơ-sở-lý-thuyết-và-công-nghệ-sử-dụng)
- [Chương 3: Phân tích và thiết kế hệ thống](#chương-3-phân-tích-và-thiết-kế-hệ-thống)
- [Chương 4: Triển khai hệ thống](#chương-4-triển-khai-hệ-thống)
- [Chương 5: Kết quả và demo](#chương-5-kết-quả-và-demo)
- [Chương 6: Kết luận và hướng phát triển](#chương-6-kết-luận-và-hướng-phát-triển)
- [Tài liệu tham khảo](#tài-liệu-tham-khảo)

---

## Chương 1: Tổng quan đề tài

### 1.1. Đặt vấn đề

Hà Nội hiện có hơn **100 tuyến xe buýt** phục vụ hàng triệu lượt hành khách mỗi ngày. Tuy nhiên, việc tìm đường đi bằng xe buýt vẫn gặp nhiều khó khăn:

- Hành khách không biết **tuyến nào đi qua** khu vực mình cần đến.
- Việc **chuyển tuyến** (đi 2-3 tuyến xe buýt nối tiếp) rất phức tạp, đặc biệt với người mới sử dụng.
- Các ứng dụng bản đồ phổ biến (Google Maps, Apple Maps) tuy có hỗ trợ xe buýt nhưng **không tập trung vào đặc thù mạng lưới xe buýt Hà Nội**.
- Thiếu công cụ **phân tích không gian** để đánh giá mức độ phủ sóng của mạng lưới xe buýt.

Vì vậy, cần xây dựng một hệ thống WebGIS chuyên biệt, hỗ trợ người dùng tìm đường xe buýt tối ưu tại Hà Nội với khả năng chuyển tuyến, tìm kiếm địa chỉ, và phân tích không gian.

### 1.2. Mục tiêu đề tài

**Mục tiêu chung:** Xây dựng hệ thống WebGIS hỗ trợ tìm đường xe buýt thông minh, áp dụng các chuẩn OGC và công nghệ GIS hiện đại.

**Mục tiêu cụ thể:**

1. Xây dựng **thuật toán tìm đường xe buýt** hỗ trợ chuyển tuyến (1-2 lần), đề xuất nhiều phương án di chuyển tối ưu.
2. Tích hợp **GeoServer** phục vụ dữ liệu bản đồ chuẩn WMS/WFS theo tiêu chuẩn OGC.
3. Phát triển giao diện bản đồ web chuyên nghiệp với **OpenLayers**, hỗ trợ tương tác đa lớp.
4. Ứng dụng **Turf.js** cho phân tích không gian phía client (vùng phủ sóng trạm, mật độ tuyến).
5. Tích hợp **Geocoding** (Nominatim) cho phép tìm kiếm địa chỉ bằng tên đường/địa điểm.
6. Đóng gói hệ thống bằng **Docker Compose** để triển khai dễ dàng.

### 1.3. Phạm vi nghiên cứu

- **Không gian:** Mạng lưới xe buýt nội thành Hà Nội.
- **Dữ liệu:** Dữ liệu tuyến xe buýt, trạm dừng, và lộ trình thực tế.
- **Đối tượng sử dụng:** Hành khách đi xe buýt, nhà quản lý giao thông công cộng.

### 1.4. Ý nghĩa thực tiễn

- Giúp hành khách dễ dàng tra cứu và lựa chọn phương án di chuyển bằng xe buýt tại Hà Nội.
- Cung cấp công cụ phân tích không gian cho nhà quản lý đánh giá mức độ phủ sóng của mạng lưới xe buýt.
- Ứng dụng các tiêu chuẩn WebGIS (OGC) vào bài toán thực tế, phục vụ mục đích học tập và nghiên cứu.

---

## Chương 2: Cơ sở lý thuyết và công nghệ sử dụng

### 2.1. WebGIS và tiêu chuẩn OGC

**WebGIS** (Web Geographic Information System) là hệ thống thông tin địa lý hoạt động trên nền tảng web, cho phép người dùng truy cập, truy vấn và phân tích dữ liệu không gian thông qua trình duyệt.

**Tiêu chuẩn OGC** (Open Geospatial Consortium) là bộ tiêu chuẩn mở cho dữ liệu không gian, bao gồm:

| Tiêu chuẩn | Mô tả | Ứng dụng trong đề tài |
|-------------|--------|----------------------|
| **WMS** (Web Map Service) | Phục vụ bản đồ dạng ảnh (PNG/JPEG) | Hiển thị lớp bản đồ tuyến/trạm từ GeoServer |
| **WFS** (Web Feature Service) | Phục vụ dữ liệu vector (GeoJSON/GML) | Truy vấn không gian (tìm trạm trong vùng) |
| **SLD** (Styled Layer Descriptor) | Định nghĩa kiểu hiển thị lớp bản đồ | Tạo style cho tuyến xe buýt, trạm dừng |

### 2.2. GeoServer

**GeoServer** là phần mềm mã nguồn mở phục vụ dữ liệu không gian theo chuẩn OGC. Trong đề tài, GeoServer đóng vai trò:

- **Map Server:** Phục vụ các lớp bản đồ (bus_stations, bus_routes) qua WMS/WFS.
- **Kết nối PostGIS:** Đọc dữ liệu trực tiếp từ database PostgreSQL/PostGIS.
- **Styling:** Áp dụng SLD styles để hiển thị tuyến xe buýt theo màu sắc, trạm dừng theo biểu tượng.

### 2.3. OpenLayers

**OpenLayers** là thư viện JavaScript mã nguồn mở cho hiển thị bản đồ tương tác trên web. So với Leaflet, OpenLayers có ưu điểm:

- Hỗ trợ native **WMS/WFS** từ GeoServer.
- **Layer management** mạnh mẽ (chuyển đổi, bật/tắt lớp bản đồ).
- Tích hợp sẵn công cụ **đo lường** (measure) khoảng cách và diện tích.
- Phù hợp với các dự án WebGIS chuyên nghiệp, yêu cầu cao về xử lý dữ liệu không gian.

### 2.4. Turf.js

**Turf.js** là thư viện JavaScript cho phân tích không gian phía client. Các chức năng sử dụng trong đề tài:

| Chức năng | Hàm Turf.js | Ứng dụng |
|-----------|-------------|----------|
| Tạo vùng đệm | `turf.buffer()` | Hiển thị bán kính phục vụ 300m/500m quanh trạm |
| Tính khoảng cách | `turf.distance()` | Tính khoảng cách đi bộ từ user đến trạm |
| Phân tích điểm | `turf.pointsWithinPolygon()` | Tìm trạm trong vùng chọn |
| Tạo convex hull | `turf.convex()` | Xác định vùng phủ sóng mạng lưới |

### 2.5. Thuật toán tìm đường - Dijkstra

**Thuật toán Dijkstra** là thuật toán tìm đường đi ngắn nhất trên đồ thị có trọng số không âm. Trong đề tài, thuật toán được áp dụng cho bài toán tìm đường xe buýt với chuyển tuyến:

**Mô hình đồ thị:**
- **Đỉnh (Node):** Mỗi trạm xe buýt là một đỉnh.
- **Cạnh (Edge):**
  - Cạnh giữa 2 trạm liên tiếp trên cùng tuyến → trọng số = thời gian di chuyển bằng xe buýt.
  - Cạnh giữa 2 trạm gần nhau nhưng khác tuyến → trọng số = thời gian chuyển tuyến (~5 phút).
  - Cạnh từ vị trí người dùng đến trạm gần nhất → trọng số = thời gian đi bộ.

**Hàm trọng số:**

```
W(path) = α × T_đi_bộ + β × T_xe_buýt + γ × N_chuyển_tuyến
```

Trong đó:
- `T_đi_bộ`: Tổng thời gian đi bộ (phút)
- `T_xe_buýt`: Tổng thời gian ngồi trên xe buýt (phút)
- `N_chuyển_tuyến`: Số lần chuyển tuyến (0, 1, hoặc 2)
- `α, β, γ`: Hệ số ưu tiên (có thể điều chỉnh theo preference của người dùng)

**Ràng buộc:** Tối đa 2 lần chuyển tuyến để đảm bảo tính thực tiễn.

### 2.6. Django REST Framework + PostGIS

| Công nghệ | Vai trò |
|------------|---------|
| **Django** | Web framework Python, xử lý backend logic |
| **Django REST Framework** | Xây dựng RESTful API |
| **PostgreSQL** | Hệ quản trị CSDL quan hệ |
| **PostGIS** | Extension không gian cho PostgreSQL, hỗ trợ truy vấn GIS (ST_DWithin, ST_Buffer, ST_Distance) |

### 2.7. Docker

**Docker** cho phép đóng gói toàn bộ hệ thống (database, backend, frontend, GeoServer) thành các container độc lập, đảm bảo:

- Triển khai nhất quán trên mọi môi trường.
- Dễ dàng cài đặt và chạy hệ thống chỉ với một lệnh `docker-compose up`.
- Quản lý phiên bản và cấu hình rõ ràng.

### 2.8. OSRM (Open Source Routing Machine)

**OSRM** là dịch vụ tìm đường mã nguồn mở dựa trên dữ liệu OpenStreetMap. Trong đề tài, OSRM được sử dụng để:

- Tính toán **đường đi bộ** từ vị trí người dùng đến trạm xe buýt gần nhất.
- Trả về **geometry** (hình dạng đường đi) và **khoảng cách/thời gian** thực tế.

### 2.9. Nominatim (Geocoding)

**Nominatim** là dịch vụ geocoding mã nguồn mở của OpenStreetMap, cho phép:

- **Forward geocoding:** Chuyển tên địa chỉ/địa điểm thành tọa độ (lat, lng).
- **Reverse geocoding:** Chuyển tọa độ thành tên địa chỉ.
- **Autocomplete:** Gợi ý địa chỉ khi người dùng nhập liệu.

---

## Chương 3: Phân tích và thiết kế hệ thống

### 3.1. Kiến trúc tổng thể

```
┌─────────────────────────────────────────────────────────────┐
│                      NGƯỜI DÙNG (Browser)                   │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│                  FRONTEND (React)                            │
│  ┌──────────────┐  ┌──────────────┐  ┌───────────────────┐  │
│  │  OpenLayers   │  │  Turf.js     │  │  SearchBox        │  │
│  │  (Bản đồ)    │  │  (Phân tích) │  │  (Tìm kiếm)      │  │
│  └──────┬───────┘  └──────────────┘  └───────────────────┘  │
└─────────┼───────────────────────────────────────────────────┘
          │                    │
    WMS/WFS                REST API
          │                    │
┌─────────▼──────┐   ┌────────▼──────────────────────────────┐
│   GeoServer    │   │        BACKEND (Django REST)           │
│                │   │  ┌─────────────┐  ┌────────────────┐  │
│  - WMS layers  │   │  │ Route       │  │ Geocoding      │  │
│  - WFS layers  │   │  │ Optimizer   │  │ Service        │  │
│  - SLD styles  │   │  │ (Dijkstra)  │  │ (Nominatim)    │  │
│                │   │  └──────┬──────┘  └────────────────┘  │
└────────┬───────┘   └────────┼──────────────────────────────┘
         │                    │
         └──────────┬─────────┘
                    │
         ┌──────────▼──────────┐       ┌──────────────────┐
         │  PostgreSQL/PostGIS │       │  OSRM            │
         │                    │       │  (Walking Route)  │
         │  - bus_stations    │       └──────────────────┘
         │  - bus_routes      │
         │  - route_stations  │       ┌──────────────────┐
         │                    │       │  Nominatim        │
         └────────────────────┘       │  (Geocoding API)  │
                                      └──────────────────┘
```

**Luồng dữ liệu chính:**

1. Người dùng nhập điểm đi/đến trên giao diện (click bản đồ hoặc tìm kiếm địa chỉ).
2. Frontend gửi request tới Backend API.
3. Backend sử dụng thuật toán Dijkstra truy vấn PostGIS, tìm phương án tối ưu.
4. Backend trả về danh sách phương án (bao gồm các tuyến, trạm chuyển, đường đi bộ).
5. Frontend hiển thị kết quả trên bản đồ OpenLayers, kết hợp WMS/WFS layers từ GeoServer.

### 3.2. Thiết kế cơ sở dữ liệu

#### Sơ đồ quan hệ (ERD)

```
┌──────────────────┐       ┌──────────────────────┐
│   BusStation     │       │      BusRoute         │
├──────────────────┤       ├──────────────────────-┤
│ id (PK)          │       │ id (PK)               │
│ name             │◄──────│ start_station (FK)     │
│ code (unique)    │◄──────│ end_station (FK)       │
│ geom (Point)     │       │ name                   │
└────────┬─────────┘       │ route_code             │
         │                 │ geom (LineString)       │
         │                 │ direction (go/return)   │
         │                 └───────────┬─────────────┘
         │                             │
         │    ┌────────────────────┐    │
         │    │   RouteStation     │    │
         │    ├────────────────────┤    │
         └────│ station (FK)       │    │
              │ route (FK)  ───────┼────┘
              │ order              │
              │                    │
              │ unique: (route,    │
              │         station)   │
              └────────────────────┘
```

#### Chi tiết các bảng

**BusStation** - Trạm xe buýt:
| Trường | Kiểu | Mô tả |
|--------|------|-------|
| `id` | AutoField (PK) | Khóa chính |
| `name` | CharField(255) | Tên trạm (VD: "Bến xe Mỹ Đình") |
| `code` | CharField(20), unique | Mã trạm (VD: "MD01") |
| `geom` | PointField (SRID 4326) | Tọa độ vị trí trạm (WGS84) |

**BusRoute** - Tuyến xe buýt:
| Trường | Kiểu | Mô tả |
|--------|------|-------|
| `id` | AutoField (PK) | Khóa chính |
| `name` | CharField(255) | Tên tuyến (VD: "Tuyến 01: Bến xe Gia Lâm - ...") |
| `route_code` | CharField(20) | Mã tuyến (VD: "01", "32") |
| `geom` | LineStringField (SRID 4326) | Hình học tuyến đường |
| `start_station` | ForeignKey(BusStation) | Trạm đầu (tự động cập nhật) |
| `end_station` | ForeignKey(BusStation) | Trạm cuối (tự động cập nhật) |
| `direction` | CharField (go/return) | Lượt đi hoặc lượt về |

**RouteStation** - Quan hệ tuyến-trạm (bảng trung gian):
| Trường | Kiểu | Mô tả |
|--------|------|-------|
| `route` | ForeignKey(BusRoute) | Tuyến xe buýt |
| `station` | ForeignKey(BusStation) | Trạm xe buýt |
| `order` | PositiveIntegerField | Thứ tự trạm trên tuyến |

*Ràng buộc:* `unique_together = (route, station)` - Mỗi trạm chỉ xuất hiện 1 lần trên 1 tuyến.

### 3.3. Thiết kế API (RESTful)

| Method | Endpoint | Mô tả | Input | Output |
|--------|----------|--------|-------|--------|
| `POST` | `/api/routes/find/` | Tìm đường xe buýt tối ưu | `start_lat, start_lng, end_lat, end_lng` | Danh sách phương án (top 3) |
| `GET` | `/api/routes/` | Lấy danh sách tất cả tuyến | - | Danh sách tuyến + geometry |
| `GET` | `/api/routes/<code>/` | Chi tiết 1 tuyến | route_code | Thông tin tuyến + danh sách trạm |
| `GET` | `/api/stations/` | Lấy danh sách tất cả trạm | - | Danh sách trạm + tọa độ |
| `GET` | `/api/geocode/` | Tìm kiếm địa chỉ | `q` (query string) | Danh sách kết quả (tên, tọa độ) |
| `GET` | `/api/routes/codes/` | Danh sách mã tuyến | - | List route codes |

**Ví dụ response API tìm đường (`POST /api/routes/find/`):**

```json
{
  "options": [
    {
      "type": "fastest",
      "label": "Nhanh nhất",
      "total_time_minutes": 35,
      "total_walk_distance_m": 450,
      "transfers": 1,
      "segments": [
        {
          "type": "walk",
          "from": [105.82, 21.03],
          "to_station": "Trạm Cầu Giấy",
          "distance_m": 200,
          "duration_min": 3,
          "geometry": "..."
        },
        {
          "type": "bus",
          "route_code": "32",
          "route_name": "Tuyến 32",
          "from_station": "Trạm Cầu Giấy",
          "to_station": "Trạm Ngã Tư Sở",
          "stations_count": 8,
          "duration_min": 20,
          "geometry": "..."
        },
        {
          "type": "walk",
          "from_station": "Trạm Ngã Tư Sở",
          "to_station": "Trạm Thái Hà",
          "distance_m": 150,
          "duration_min": 2,
          "note": "Chuyển tuyến"
        },
        {
          "type": "bus",
          "route_code": "01",
          "route_name": "Tuyến 01",
          "from_station": "Trạm Thái Hà",
          "to_station": "Trạm Kim Mã",
          "stations_count": 3,
          "duration_min": 8,
          "geometry": "..."
        },
        {
          "type": "walk",
          "from_station": "Trạm Kim Mã",
          "to": [105.81, 21.04],
          "distance_m": 100,
          "duration_min": 2,
          "geometry": "..."
        }
      ]
    },
    {
      "type": "least_walking",
      "label": "Ít đi bộ nhất",
      "...": "..."
    },
    {
      "type": "direct",
      "label": "Đi thẳng (không chuyển tuyến)",
      "...": "..."
    }
  ]
}
```

### 3.4. Thiết kế thuật toán tìm đường chuyển tuyến

#### Bước 1: Xây dựng đồ thị (Graph)

```
Input: Dữ liệu từ bảng BusStation, BusRoute, RouteStation
Output: Đồ thị G = (V, E) với trọng số

Quy trình:
1. V = tập hợp tất cả BusStation
2. Với mỗi BusRoute r:
     Với mỗi cặp trạm liên tiếp (s_i, s_{i+1}) trên r:
       Thêm cạnh E(s_i, s_{i+1}) với weight = khoảng_cách / tốc_độ_bus
       Gắn metadata: route_code = r.route_code
3. Với mỗi cặp trạm (s_a, s_b) thuộc tuyến khác nhau:
     Nếu khoảng_cách(s_a, s_b) < 300m:  (trạm chuyển tuyến)
       Thêm cạnh E(s_a, s_b) với weight = 5 phút (thời gian chuyển)
       Gắn metadata: type = "transfer"
```

#### Bước 2: Tìm đường (Modified Dijkstra)

```
Input: Vị trí user (start), Vị trí đích (end), max_transfers = 2
Output: Top 3 phương án tối ưu

Quy trình:
1. Tìm trạm gần start (bán kính 1km) → thêm cạnh ảo (start → trạm)
2. Tìm trạm gần end (bán kính 1km) → thêm cạnh ảo (trạm → end)
3. Chạy Dijkstra với ràng buộc:
     - State = (current_node, current_route, num_transfers)
     - Khi đi qua cạnh "transfer" → num_transfers += 1
     - Nếu num_transfers > max_transfers → bỏ qua nhánh này
4. Thu thập tất cả đường đi hợp lệ
5. Sắp xếp và trả về top 3 theo tiêu chí khác nhau
```

#### Bước 3: Ranking phương án

| Tiêu chí | Mô tả | Ưu tiên |
|-----------|--------|---------|
| Nhanh nhất | Tổng thời gian (đi bộ + xe buýt + chuyển tuyến) nhỏ nhất | Phương án 1 |
| Ít đi bộ | Tổng khoảng cách đi bộ nhỏ nhất | Phương án 2 |
| Ít chuyển | Ưu tiên đi thẳng, sau đó 1 lần chuyển | Phương án 3 |

### 3.5. Thiết kế GeoServer

#### Workspace & Datastore

```
Workspace: hanoi_bus
Datastore: postgis_bus (kết nối PostgreSQL/PostGIS)

Published Layers:
├── hanoi_bus:bus_stations     (Point layer - WMS + WFS)
├── hanoi_bus:bus_routes       (LineString layer - WMS + WFS)
└── hanoi_bus:station_buffers  (Polygon layer - WMS, SQL View)
```

#### SLD Styles

- **bus_stations.sld:** Icon trạm dừng, hiển thị tên khi zoom gần.
- **bus_routes.sld:** Đường tuyến xe buýt, màu xanh (lượt đi) / cam (lượt về), mũi tên hướng di chuyển.
- **station_buffers.sld:** Vùng đệm 300m/500m quanh trạm, màu bán trong suốt.

### 3.6. Thiết kế giao diện (Frontend)

#### Bố cục trang chính

```
┌──────────────────────────────────────────────────────────┐
│  NAVBAR: Logo | Trang chủ | Tra cứu tuyến | Phân tích   │
├────────────────────────────────┬─────────────────────────┤
│                                │  PANEL BÊN PHẢI        │
│                                │                         │
│    BẢN ĐỒ (OpenLayers)        │  ┌───────────────────┐  │
│                                │  │ Tìm kiếm điểm đi  │  │
│    - WMS layers từ GeoServer   │  │ [input + geocoding]│  │
│    - Tuyến xe buýt (màu sắc)  │  ├───────────────────┤  │
│    - Trạm dừng (icon)         │  │ Tìm kiếm điểm đến │  │
│    - Đường đi bộ (đứt nét)    │  │ [input + geocoding]│  │
│    - Vùng buffer (bán kính)   │  ├───────────────────┤  │
│                                │  │ [Tìm đường]  btn  │  │
│    ┌─────────────────┐         │  ├───────────────────┤  │
│    │ Layer Switcher   │         │  │ KẾT QUẢ:          │  │
│    │ ☑ Trạm dừng     │         │  │                   │  │
│    │ ☑ Tuyến xe buýt │         │  │ Phương án 1 (35') │  │
│    │ ☐ Vùng phủ sóng │         │  │ Phương án 2 (40') │  │
│    │ ☐ Mật độ tuyến  │         │  │ Phương án 3 (45') │  │
│    └─────────────────┘         │  │                   │  │
│                                │  │ [Chi tiết ▼]      │  │
│    ┌────────────┐              │  └───────────────────┘  │
│    │ Measure 📏 │              │                         │
│    └────────────┘              │                         │
├────────────────────────────────┴─────────────────────────┤
│  FOOTER                                                   │
└──────────────────────────────────────────────────────────┘
```

#### Các trang chính

| Trang | Đường dẫn | Mô tả |
|-------|-----------|-------|
| Trang chủ / Tìm đường | `/` | Bản đồ + panel tìm đường xe buýt |
| Tra cứu tuyến | `/routes` | Danh sách tuyến, click xem chi tiết trên bản đồ |
| Chi tiết tuyến | `/routes/:code` | Hiển thị 1 tuyến với toàn bộ trạm trên bản đồ |
| Kết quả tìm đường | `/result` | Hiển thị chi tiết phương án đã chọn |
| Phân tích không gian | `/analysis` | Công cụ buffer, mật độ tuyến, thống kê |

---

## Chương 4: Triển khai hệ thống

### 4.1. Stack công nghệ

| Tầng | Công nghệ | Phiên bản | Vai trò |
|------|-----------|-----------|---------|
| **Frontend** | React | 19.x | Framework giao diện |
| | OpenLayers | 10.x | Thư viện bản đồ web |
| | Turf.js | 7.x | Phân tích không gian client |
| | Axios | 1.x | HTTP client |
| **Backend** | Django | 5.2 | Web framework |
| | Django REST Framework | 3.16 | RESTful API |
| | django-cors-headers | 4.x | Xử lý CORS |
| | python-decouple | 3.x | Quản lý biến môi trường |
| **Database** | PostgreSQL | 15 | CSDL quan hệ |
| | PostGIS | 3.x | Extension không gian |
| **Map Server** | GeoServer | 2.25 | Phục vụ WMS/WFS |
| **Services** | OSRM | - | Routing đi bộ |
| | Nominatim | - | Geocoding |
| **DevOps** | Docker | - | Container hóa |
| | Docker Compose | - | Orchestration |

### 4.2. Cấu trúc dự án

```
WebGIS-BusRouting/
│
├── docker-compose.yml            # Orchestration toàn bộ services
├── .env.example                  # Template biến môi trường
├── .gitignore
│
├── backend/                      # Django REST API
│   ├── Dockerfile
│   ├── requirements.txt
│   ├── manage.py
│   ├── backend/                  # Project settings
│   │   ├── settings.py
│   │   └── urls.py
│   └── maps/                     # App chính
│       ├── models.py             # BusStation, BusRoute, RouteStation
│       ├── views.py              # API endpoints
│       ├── serializers.py        # DRF serializers
│       ├── urls.py               # URL routing
│       ├── services/
│       │   ├── graph_builder.py  # Xây dựng đồ thị mạng lưới
│       │   ├── route_optimizer.py # Dijkstra + ranking
│       │   ├── route_finder.py   # Orchestrator tìm đường
│       │   ├── station_filter.py # Lọc trạm theo vùng
│       │   ├── route_path.py     # Truy vấn lộ trình
│       │   ├── get_route_geom.py # Lấy geometry từ OSRM
│       │   └── geocoding.py      # Proxy Nominatim
│       └── tests/
│           ├── test_models.py
│           ├── test_services.py
│           └── test_views.py
│
├── frontend/                     # React SPA
│   ├── Dockerfile
│   ├── package.json
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── pages/
│       │   ├── BusMap.js         # Trang chính (OpenLayers)
│       │   ├── RouteDetail.jsx   # Chi tiết tuyến
│       │   ├── ResultRoute.jsx   # Kết quả tìm đường
│       │   └── Analysis.jsx      # Phân tích không gian
│       ├── components/
│       │   ├── SearchBox.jsx     # Tìm kiếm địa chỉ
│       │   ├── RouteOptions.jsx  # Hiển thị phương án
│       │   ├── LayerSwitcher.jsx # Chuyển đổi lớp bản đồ
│       │   └── Navbar.js         # Thanh điều hướng
│       ├── utils/
│       │   ├── spatialAnalysis.js # Turf.js functions
│       │   ├── mapHelpers.js     # OpenLayers helpers
│       │   └── geomParser.js     # Parse WKT geometry
│       ├── services/
│       │   └── api.js            # Axios API calls
│       └── hooks/
│           ├── useUserLocation.js
│           └── useDestinationMode.js
│
├── geoserver/                    # GeoServer config
│   ├── styles/                   # SLD style files
│   │   ├── bus_stations.sld
│   │   ├── bus_routes.sld
│   │   └── station_buffers.sld
│   └── data/                     # Workspace configuration
│
└── data/                         # Dữ liệu nguồn
    ├── hanoi_bus_routes.csv
    ├── hanoi_bus_stations.csv
    └── hanoi_route_stations.csv
```

### 4.3. Docker Compose

Hệ thống được đóng gói thành 4 service chính:

```yaml
services:
  db:
    image: postgis/postgis:15-3.3
    # PostgreSQL + PostGIS database
    # Volume: persistent data

  backend:
    build: ./backend
    # Django REST API
    # Depends on: db
    # Port: 8000

  frontend:
    build: ./frontend
    # React app served by Nginx
    # Port: 3000

  geoserver:
    image: kartoza/geoserver:2.25.0
    # GeoServer map server
    # Connects to: db
    # Port: 8080
```

**Khởi chạy toàn bộ hệ thống:**
```bash
docker-compose up -d
```

### 4.4. Các chức năng chính

#### 4.4.1. Tìm đường xe buýt thông minh

**Mô tả:** Người dùng nhập điểm đi và điểm đến, hệ thống tìm và đề xuất top 3 phương án di chuyển bằng xe buýt.

**Quy trình:**
1. Người dùng nhập điểm đi/đến bằng cách:
   - Click trực tiếp trên bản đồ, hoặc
   - Tìm kiếm địa chỉ qua ô SearchBox (Nominatim geocoding)
2. Nhấn "Tìm đường" → gửi request tới API.
3. Backend xây dựng đồ thị, chạy Dijkstra, trả về top 3 phương án.
4. Frontend hiển thị các phương án lên panel bên phải.
5. Người dùng chọn phương án → hiển thị chi tiết trên bản đồ:
   - Đường đi bộ (nét đứt màu xanh lá)
   - Đường xe buýt (nét liền theo màu tuyến)
   - Điểm chuyển tuyến (icon đặc biệt)
   - Trạm lên/xuống (icon trạm)

**Hỗ trợ chuyển tuyến:** Tối đa 2 lần chuyển, hệ thống tự động tìm trạm chuyển tuyến tối ưu.

#### 4.4.2. Tìm kiếm địa chỉ (Geocoding)

**Mô tả:** Ô tìm kiếm với autocomplete, cho phép nhập tên đường/địa điểm thay vì click bản đồ.

**Chi tiết:**
- Tích hợp Nominatim API (OpenStreetMap).
- Debounce 300ms để giảm tải API.
- Hiển thị danh sách gợi ý, click để chọn và zoom bản đồ đến vị trí.
- Hỗ trợ tiếng Việt có dấu.

#### 4.4.3. Hiển thị bản đồ đa lớp (GeoServer + OpenLayers)

**Mô tả:** Bản đồ web tương tác với nhiều lớp dữ liệu, phục vụ qua chuẩn WMS/WFS.

**Các lớp bản đồ:**

| Lớp | Nguồn | Giao thức | Mô tả |
|-----|-------|-----------|-------|
| Base map | OpenStreetMap | XYZ Tiles | Nền bản đồ |
| Trạm xe buýt | GeoServer | WMS/WFS | Vị trí các trạm dừng |
| Tuyến xe buýt | GeoServer | WMS | Lộ trình các tuyến |
| Vùng phủ sóng | GeoServer | WMS | Buffer 300m/500m quanh trạm |
| Kết quả tìm đường | Client | Vector | Đường đi bộ + xe buýt |

**Công cụ bản đồ:**
- **Layer Switcher:** Bật/tắt các lớp dữ liệu.
- **Measure Tool:** Đo khoảng cách và diện tích trên bản đồ.
- **Zoom/Pan:** Điều hướng bản đồ.
- **Popup:** Click trạm/tuyến để xem thông tin chi tiết.

#### 4.4.4. Phân tích không gian (Turf.js)

**Mô tả:** Công cụ phân tích GIS phía client sử dụng Turf.js.

**Chức năng:**

| Chức năng | Mô tả |
|-----------|-------|
| **Buffer trạm** | Tạo vùng đệm 300m/500m quanh mỗi trạm, hiển thị vùng phục vụ |
| **Mật độ tuyến** | Phân tích và hiển thị khu vực có nhiều/ít tuyến xe buýt đi qua |
| **Thống kê vùng** | Chọn vùng trên bản đồ → đếm số trạm, tuyến trong vùng |
| **Khoảng cách** | Tính khoảng cách thực tế (geodesic) giữa 2 điểm |

#### 4.4.5. Tra cứu tuyến xe buýt

**Mô tả:** Xem danh sách và chi tiết từng tuyến xe buýt.

**Chi tiết:**
- Danh sách tất cả tuyến (mã tuyến, tên, trạm đầu/cuối).
- Click tuyến → hiển thị lộ trình trên bản đồ với danh sách trạm theo thứ tự.
- Phân biệt lượt đi (xanh) và lượt về (cam).

### 4.5. Dữ liệu xe buýt Hà Nội

| Thông tin | Chi tiết |
|-----------|----------|
| **Nguồn dữ liệu** | Thu thập từ timbuyt.vn, dữ liệu mở Hà Nội |
| **Số tuyến** | 100+ tuyến nội thành |
| **Số trạm** | 2000+ trạm dừng |
| **Định dạng** | CSV / GeoJSON, import vào PostGIS |
| **Hệ tọa độ** | WGS84 (EPSG:4326) |
| **Cập nhật** | Dữ liệu tĩnh (snapshot thời điểm thu thập) |

### 4.6. Quản lý cấu hình & Bảo mật

- **Biến môi trường:** Toàn bộ credentials (DB password, SECRET_KEY, API URLs) được quản lý qua file `.env`, không hardcode trong source code.
- **CORS:** Chỉ cho phép request từ frontend domain.
- **Input validation:** Kiểm tra tọa độ lat/lng hợp lệ (bounds check) trước khi xử lý.

---

## Chương 5: Kết quả và Demo

### 5.1. Kịch bản sử dụng chính

**Kịch bản 1: Tìm đường xe buýt từ nhà đến trường**

1. Người dùng mở ứng dụng, bản đồ hiển thị khu vực Hà Nội.
2. Nhập "Đại học Bách Khoa Hà Nội" vào ô điểm đến → hệ thống gợi ý và zoom đến vị trí.
3. Nhấn "Lấy vị trí của tôi" → hệ thống lấy GPS hiện tại làm điểm đi.
4. Nhấn "Tìm đường" → hệ thống trả về 3 phương án:
   - **Phương án 1 (Nhanh nhất):** Đi bộ 200m → Tuyến 32 (8 trạm) → Chuyển → Tuyến 01 (3 trạm) → Đi bộ 100m. Tổng: 35 phút.
   - **Phương án 2 (Ít đi bộ):** Đi bộ 100m → Tuyến 25 (12 trạm) → Chuyển → Tuyến 07 (5 trạm) → Đi bộ 50m. Tổng: 42 phút.
   - **Phương án 3 (Đi thẳng):** Đi bộ 500m → Tuyến 21 (15 trạm) → Đi bộ 300m. Tổng: 50 phút.
5. Người dùng chọn phương án 1 → bản đồ hiển thị chi tiết đường đi.

**Kịch bản 2: Tra cứu tuyến xe buýt**

1. Người dùng chọn "Tra cứu tuyến" trên navbar.
2. Danh sách tuyến hiển thị, người dùng tìm tuyến "32".
3. Click → bản đồ hiển thị toàn bộ lộ trình tuyến 32 với các trạm.
4. Click vào trạm → popup hiển thị tên, mã trạm, các tuyến đi qua.

**Kịch bản 3: Phân tích vùng phủ sóng**

1. Người dùng chọn "Phân tích" trên navbar.
2. Bật lớp "Vùng phủ sóng 500m" → bản đồ hiển thị buffer quanh các trạm.
3. Quan sát khu vực nào bị "trắng" (không nằm trong vùng phục vụ).
4. Sử dụng công cụ đo khoảng cách để đo từ khu dân cư đến trạm gần nhất.

### 5.2. Các màn hình chính

| STT | Màn hình | Mô tả |
|-----|----------|-------|
| 1 | Trang chủ - Bản đồ | Bản đồ OpenLayers với các lớp WMS, panel tìm đường bên phải |
| 2 | Kết quả tìm đường | Hiển thị 3 phương án, click để xem chi tiết trên bản đồ |
| 3 | Chi tiết phương án | Đường đi bộ (nét đứt) + đường xe buýt (nét liền) + điểm chuyển tuyến |
| 4 | Tra cứu tuyến | Danh sách tuyến, click hiển thị lộ trình trên bản đồ |
| 5 | Phân tích không gian | Buffer zones, mật độ tuyến, thống kê |

---

## Chương 6: Kết luận và hướng phát triển

### 6.1. Kết quả đạt được

Đồ án đã xây dựng thành công hệ thống WebGIS hỗ trợ tìm đường xe buýt tại Hà Nội với các kết quả:

1. **Thuật toán tìm đường thông minh:** Triển khai thuật toán Dijkstra trên đồ thị mạng lưới xe buýt, hỗ trợ chuyển tuyến tối đa 2 lần, đề xuất top 3 phương án tối ưu theo các tiêu chí khác nhau (nhanh nhất, ít đi bộ, ít chuyển).

2. **Hệ thống WebGIS chuẩn OGC:** Tích hợp GeoServer phục vụ dữ liệu bản đồ qua WMS/WFS, tuân thủ tiêu chuẩn OGC. Giao diện bản đồ OpenLayers hỗ trợ hiển thị đa lớp, chuyển đổi lớp, và công cụ đo lường.

3. **Phân tích không gian:** Ứng dụng Turf.js cho phân tích vùng phủ sóng trạm xe buýt, mật độ tuyến, hỗ trợ đánh giá mạng lưới giao thông công cộng.

4. **Tìm kiếm địa chỉ:** Tích hợp Nominatim geocoding, cho phép người dùng tìm kiếm bằng tên đường/địa điểm thay vì chỉ click bản đồ.

5. **Triển khai Docker:** Đóng gói toàn bộ hệ thống (PostgreSQL/PostGIS, Django, React, GeoServer) bằng Docker Compose, dễ dàng cài đặt và triển khai.

### 6.2. Hạn chế

1. **Dữ liệu tĩnh:** Hệ thống sử dụng dữ liệu xe buýt thu thập tại một thời điểm, chưa cập nhật tự động khi có thay đổi tuyến/trạm.
2. **Không có real-time:** Chưa hiển thị vị trí xe buýt thời gian thực, chưa dự đoán thời gian chờ xe.
3. **Tốc độ xe buýt ước tính:** Thuật toán sử dụng tốc độ trung bình cố định, chưa tính đến tình trạng giao thông.
4. **Chỉ hỗ trợ desktop:** Giao diện chưa được tối ưu đầy đủ cho thiết bị di động.

### 6.3. Hướng phát triển

Trong tương lai, hệ thống có thể được mở rộng với các chức năng sau:

| STT | Hướng phát triển | Mô tả | Độ phức tạp |
|-----|-----------------|-------|-------------|
| 1 | **Real-time GPS tracking** | Tích hợp dữ liệu GPS xe buýt thời gian thực, hiển thị vị trí xe trên bản đồ, dự đoán thời gian đến trạm | Cao |
| 2 | **Tích hợp GTFS Realtime** | Sử dụng chuẩn GTFS (General Transit Feed Specification) để đồng bộ lịch trình và cập nhật thời gian thực | Cao |
| 3 | **AI dự đoán thời gian** | Sử dụng Machine Learning để dự đoán thời gian di chuyển dựa trên dữ liệu lịch sử, thời tiết, giờ cao điểm | Rất cao |
| 4 | **Ứng dụng di động** | Phát triển mobile app (React Native / Flutter) với đầy đủ tính năng, hỗ trợ offline | Cao |
| 5 | **Hỗ trợ đa thành phố** | Mở rộng hệ thống cho TP.HCM, Đà Nẵng và các thành phố khác | Trung bình |
| 6 | **Tài khoản người dùng** | Đăng ký/đăng nhập, lưu tuyến đường yêu thích, lịch sử tìm kiếm | Trung bình |
| 7 | **Đánh giá & phản hồi** | Người dùng đánh giá chất lượng tuyến, báo cáo sự cố | Trung bình |
| 8 | **Tích hợp thanh toán** | Liên kết với hệ thống vé điện tử xe buýt Hà Nội | Rất cao |

---

## Tài liệu tham khảo

1. Open Geospatial Consortium (OGC). *Web Map Service (WMS) Implementation Standard.* https://www.ogc.org/standard/wms/

2. Open Geospatial Consortium (OGC). *Web Feature Service (WFS) Implementation Standard.* https://www.ogc.org/standard/wfs/

3. GeoServer Documentation. *GeoServer User Manual.* https://docs.geoserver.org/

4. OpenLayers Documentation. *OpenLayers API.* https://openlayers.org/en/latest/apidoc/

5. Turf.js Documentation. *Advanced Geospatial Analysis for Browsers and Node.* https://turfjs.org/

6. Dijkstra, E. W. (1959). *A note on two problems in connexion with graphs.* Numerische Mathematik, 1(1), 269-271.

7. Django Software Foundation. *Django Documentation.* https://docs.djangoproject.com/

8. PostGIS Development Group. *PostGIS Documentation.* https://postgis.net/documentation/

9. OpenStreetMap Contributors. *Nominatim Documentation.* https://nominatim.org/release-docs/latest/

10. OSRM Contributors. *Open Source Routing Machine Documentation.* https://project-osrm.org/docs/

11. Docker Inc. *Docker Documentation.* https://docs.docker.com/

12. Tổng công ty Vận tải Hà Nội. *Thông tin tuyến xe buýt Hà Nội.* https://timbuyt.vn/

---

*Báo cáo được tạo cho đồ án chuyên ngành WebGIS.*

*GitHub Repository: [https://github.com/NguyennMinhh/WebGIS-BusRouting](https://github.com/NguyennMinhh/WebGIS-BusRouting)*
