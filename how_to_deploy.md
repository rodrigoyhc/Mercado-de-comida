# Guía Rápida de Despliegue - Mercado de Comida

Pasos esenciales para desplegar la aplicación en un servidor **Rocky Linux (OCI)**.

---

## 1. Preparación del Entorno (Node.js y Git)
Instala Git (en caso de no tenerlo) y Node.js v24.x:
```bash
sudo dnf install -y git
curl -fsSL https://rpm.nodesource.com/setup_24.x | sudo bash -
sudo dnf install -y nodejs
```

---

## 2. Base de Datos (MongoDB 8.0)
Configura el repositorio oficial, instala MongoDB e inicia el servicio:
```bash
sudo tee /etc/yum.repos.d/mongodb-org-8.0.repo << 'EOF'
[mongodb-org-8.0]
name=MongoDB Repository
baseurl=https://repo.mongodb.org/yum/redhat/$releasever/mongodb-org/8.0/x86_64/
gpgcheck=1
enabled=1
gpgkey=https://pgp.mongodb.com/server-8.0.asc
EOF

sudo dnf install -y mongodb-org mongodb-mongosh
sudo systemctl enable --now mongod
```

---

## 3. Clonado del Repositorio e Instalación de Dependencias
Descarga el código fuente e instala los paquetes tanto para el backend como para el frontend:
```bash
git clone https://github.com/rodrigoyhc/Mercado-de-comida.git

# Backend
cd Mercado-de-comida/backend
npm install

# Frontend
cd ../frontend
npm install
```

---

## 4. Ejecución Persistente con PM2
Instala PM2 globalmente para mantener los servicios corriendo en segundo plano:
```bash
sudo npm install -g pm2

# Levantar API (Backend)
cd ~/Mercado-de-comida/backend
pm2 start npm --name "Api" -- run dev

# Levantar Vista (Frontend)
cd ~/Mercado-de-comida/frontend
pm2 start npm --name "View" -- run dev

# Guardar la lista de procesos activos
pm2 save
```

---

## 5. Servidor Web y Proxy Inverso (Nginx)
Instala Nginx, habilita los puertos en el firewall y configura SELinux:
```bash
sudo dnf install -y nginx
sudo systemctl enable --now nginx

sudo firewall-cmd --permanent --add-service=http
sudo firewall-cmd --permanent --add-service=https
sudo firewall-cmd --reload
sudo setsebool -P httpd_can_network_connect 1
```

Crea el archivo de configuración `/etc/nginx/conf.d/mercado.conf` para redirigir el tráfico hacia los puertos locales (`5173` para frontend y `3000` para backend):
```nginx
server {
    listen 80;
    server_name 23130577.fs1.jcarlos19.com;

    location / {
        proxy_pass http://127.0.0.1:5173;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Valida la sintaxis y reinicia Nginx para aplicar los cambios:
```bash
sudo nginx -t
sudo systemctl restart nginx
```