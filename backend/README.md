# SmartKart 🛒

A full-stack e-commerce web application built with Spring Boot and React.

## Tech Stack

**Backend:** Spring Boot 3.2 · Spring Security · JWT · JPA · H2 (dev) · MySQL (prod)  
**Frontend:** React 18 · Vite · Axios · React Router · React Hot Toast

## Features

- JWT authentication with refresh tokens
- Role-based access (User / Admin)
- Product search, filter by category, pagination
- Cart management with quantity controls
- Order placement and history
- Global exception handling with standard API responses
- Swagger UI at `/swagger-ui.html`

## Running Locally

### Backend
cd backend
mvn spring-boot:run

Runs on http://localhost:8081
Swagger UI: http://localhost:8081/swagger-ui.html

### Frontend
cd frontend
npm install
npm run dev

Runs on http://localhost:5173