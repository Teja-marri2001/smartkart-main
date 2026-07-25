# NovaCart Backend

Spring Boot 3 REST API for the NovaCart e-commerce platform.

## Run

```bash
# MySQL (default) — update application.properties credentials
mvn spring-boot:run

# H2 dev profile (no MySQL)
mvn spring-boot:run -Dspring-boot.run.profiles=dev
```

## Swagger

http://localhost:8081/swagger-ui.html

## Package Structure

```
com.novacart
├── controller/    REST endpoints
├── service/         Business logic
├── repository/      JPA data access
├── entity/          Database models
├── dto/             Request/Response objects
├── security/        JWT authentication
├── exception/       Global error handling
├── mapper/          DTO conversions
└── config/          OpenAPI, data seeding
```
