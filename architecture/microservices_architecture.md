# Microservices Architecture

## Overview
The backend system is composed of three main microservices:
- Order Ingestion Service
- Inventory Management Service
- Warehouse Orchestration Service

## Components
1. Order Ingestion Service
   - Java 17, Spring Boot 3
   - REST API, CSV uploads
   - Kafka integration
   - PostgreSQL staging

2. Inventory Management Service
   - GoLang, Gin Framework
   - Kafka consumer
   - REST APIs
   - PostgreSQL and Redis

3. Warehouse Orchestration Service
   - Python, FastAPI
   - Kafka integration
   - IoT telemetry via MQTT/gRPC
   - PostgreSQL and Neo4j

## Communication
- Kafka topics for asynchronous communication
- Redis for caching

## Security
- OAuth2, API Keys, JWT for authentication
- RBAC for authorization

## Monitoring
- Centralized logging, error handling, tracing

## Diagrams
- To be added

---

This document will be updated with detailed diagrams and component interaction flows.