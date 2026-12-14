# AdmitFlow

Full-stack application built using Spring Boot and React.

## Technology Stack

- Java 21
- Spring Boot 3
- Maven
- React
- TypeScript
- PostgreSQL
- Redis
- Docker
- JUnit
- Testcontainers

## Project Structure

- backend: Spring Boot application
- frontend: React application
- docker-compose.yml: PostgreSQL and Redis
- .github/workflows: CI pipeline

## Start Database

docker compose up -d postgres redis

## Start Backend

cd backend
./mvnw spring-boot:run

## Start Frontend

cd frontend
npm install
npm run dev

## Run Backend Tests

cd backend
./mvnw test# AdmitFlow-Nursing-Admission-System
