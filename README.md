# Local Dev Template (Spring Boot + React + MSSQL)

## Prerequisites
- JDK 17+
- Maven 3.9+
- Node.js (LTS)

## Backend
```bash
cd backend
mvn spring-boot:run
# http://localhost:8080/api/hello
```

Edit DB connection in `backend/src/main/resources/application.yml`.

## Frontend
```bash
cd frontend
npm install
npm run dev
# http://localhost:5173
```
The dev server proxies `/api` to `http://localhost:8080`.
