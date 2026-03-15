FROM python:3.12-slim

# Cài GDAL, GEOS, PROJ qua apt (thay cho file .whl Windows)
RUN apt-get update && apt-get install -y \
    gdal-bin \
    libgdal-dev \
    libgeos-dev \
    libproj-dev \
    binutils \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copy requirements trước để tận dụng Docker layer cache
COPY requirements.txt .
# Cài GDAL Python binding khớp với version hệ thống, rồi cài phần còn lại
RUN pip install GDAL==$(gdal-config --version) && pip install -r requirements.txt

COPY . .

EXPOSE 8000
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
