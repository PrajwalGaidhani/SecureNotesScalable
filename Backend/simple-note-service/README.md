# Note Service

Spring Boot 3 (Java 21) microservice for managing user notes. Includes JWT-based protection, Eureka discovery, OpenFeign for inter-service calls, JPA auditing, pagination, search, validation, and global exception handling.

## Features

- CRUD: `/api/notes` (create/read/update/delete)
- Pagination & sorting with `page`, `size`, `sort`
- Search: `/api/notes/search?q=keyword`
- JWT validation (HS256) with ownership check (per-user notes)
- DTO-based API
- Spring Cloud: Eureka client + OpenFeign (optional user check)
- Auditing: createdAt / updatedAt

## Quick Start

1. Prerequisites
   - Java 21
   - Maven 3.9+
   - PostgreSQL or MySQL
   - Eureka server (e.g., at `http://localhost:8761`)

2. Configure environment (examples)
   - Common:
     - `JWT_SECRET=your-32+char-secret`
     - `EUREKA_SERVER=http://localhost:8761/eureka`
   - PostgreSQL (default):
     - `DB_URL=jdbc:postgresql://localhost:5432/notes_db`
     - `DB_USERNAME=postgres`
     - `DB_PASSWORD=postgres`
     - `DB_DRIVER=org.postgresql.Driver`
   - MySQL (override):
     - `DB_URL=jdbc:mysql://localhost:3306/notes_db?useSSL=false&serverTimezone=UTC`
     - `DB_USERNAME=root`
     - `DB_PASSWORD=secret`
     - `DB_DRIVER=com.mysql.cj.jdbc.Driver`
   - Optional:
     - `USERS_VERIFY_ON_CREATE=true` (to verify user existence via User-Service)

3. Build and Run
   - `mvn spring-boot:run`
   - Or `mvn clean package` then `java -jar target/note-service-0.0.1-SNAPSHOT.jar`

4. Registering with Eureka
   - Ensure Eureka server is running at `EUREKA_SERVER`
   - Service registers as `note-service`

## Security

- Expects `Authorization: Bearer <token>`
- Token parsed using `JWT_SECRET`. `userId` is read from `userId` claim or `sub`.
- Ownership enforced by filtering queries on `userId`.

## API

- POST `/api/notes` — create a note
- GET `/api/notes` — list notes (paged)
- GET `/api/notes/{id}` — get note by id
- PUT `/api/notes/{id}` — update a note
- DELETE `/api/notes/{id}` — delete a note
- GET `/api/notes/search?q=...` — search in title/content

## Notes

- For production, prefer a proper OAuth2 Resource Server with JWKs from Auth-Service instead of shared HS256.
- Replace DTOs and Feign client to match your User-Service contract as needed.
