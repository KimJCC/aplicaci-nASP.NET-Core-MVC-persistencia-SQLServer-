# Aplicación ASP.NET Core MVC con Persistencia en SQL Server y Docker

Este repositorio contiene la solución e implementación de la **Hoja de Trabajo #2: Contenedores con Docker (Nivel Avanzado)** para el curso de **Desarrollo Web** de la Universidad Mariano Gálvez de Guatemala (Centro Universitario de Cobán).

El proyecto orquesta una aplicación web en **ASP.NET Core MVC (.NET 8)** con **Entity Framework Core** conectada a un motor de base de datos **Microsoft SQL Server 2022**, optimizada mediante compilación multi-etapa y versionada bajo **SemVer**.

---

## 🚀 Arquitectura y Buenas Prácticas

* **Compilación Multi-Stage (3 Etapas):**
  * `restore-stage`: Copia selectiva de archivos `.csproj` y ejecución de `dotnet restore` aprovechando la caché de capas.
  * `build-stage`: Compilación y publicación optimizada de los artefactos (`dotnet publish -c Release`).
  * `runtime-stage`: Imagen final ligera basada en `mcr.microsoft.com/dotnet/aspnet:8.0`, eliminando el SDK y el código fuente para reducir el tamaño en más de un 70%.
* **Control de Arranque y Healthchecks:**
  * Configuración de prueba de salud en SQL Server (`sqlcmd SELECT 1`) combinada con `depends_on: condition: service_healthy` en la aplicación web para evitar errores de conexión al inicializar el contenedor.
* **Persistencia y Redes:**
  * Uso de volúmenes nombrados (`mssql-data`) en `/var/opt/mssql` para conservar la información ante reinicios.
  * Comunicación aislada a través de una red personalizada tipo *bridge* (`mssql-net`).
* **Versionado Semántico (SemVer):**
  * Publicación de imágenes en Container Registry con doble etiquetado inmutable (`1.0.0`) y de seguimiento (`latest`).

---

## 🛠️ Estructura del Proyecto

```text
├── aspnet-app/
│   ├── AspNetMvcApp/
│   │   ├── Controllers/
│   │   ├── Models/
│   │   ├── Views/
│   │   ├── Program.cs
│   │   └── AspNetMvcApp.csproj
│   ├── .dockerignore
│   ├── Dockerfile
│   └── docker-compose.yml
├── api-node/             # Microservicio API REST con MongoDB
├── frontend-proxy/       # Frontend y Reverse Proxy Nginx
└── README.md
