# AegisAI

## Project Overview

AegisAI is an AI-powered financial intelligence platform designed to help investors manage portfolios, analyze financial data, monitor investments, upload documents, and interact with an AI assistant.

The goal is to build a production-grade SaaS platform using modern backend architecture and scalable software engineering principles.

This project is intended to serve both as a portfolio project and as a real-world product.

---

# Technology Stack

## Backend

- Python 3.11
- FastAPI
- Motor (MongoDB Async Driver)
- MongoDB
- Pydantic v2
- python-jose
- pwdlib (Argon2)
- Uvicorn

## Frontend

- Next.js
- TypeScript
- TailwindCSS
- shadcn/ui

## Infrastructure

- Docker
- Docker Compose
- GitHub
- GitHub Actions (planned)

## Deployment (Future)

- AWS
- MongoDB Atlas
- Nginx
- Redis
- Celery / Background Tasks

---

# Backend Architecture

The backend follows Clean Architecture principles.

Folder structure:

app/

    application/
        factory.py
        lifespan.py

    core/
        config/
        database/
        logging/
        security/

    modules/

        identity/

        portfolio/

        analytics/

        ai/

        documents/

    shared/

        database/

        exceptions/

        schemas/

Each module contains:

api/
models/
schemas/
repositories/
services/
dependencies.py
exceptions.py

---

# Architectural Principles

Always follow these rules.

## 1. Repository Pattern

Business logic must never access MongoDB directly.

Services communicate only with repositories.

Repositories communicate with MongoDB.

Example

Router

↓

Service

↓

Repository

↓

MongoDB

---

## 2. Dependency Injection

Every service must be injected using FastAPI Depends.

Never instantiate services inside routers.

---

## 3. Separation of Concerns

Routers

- HTTP only

Services

- Business logic only

Repositories

- Database only

Schemas

- API contracts

Models

- Database models

---

## 4. Global Exception Handling

All custom exceptions inherit from:

ApplicationException

Only one global exception handler exists.

No module-specific handlers.

---

## 5. JWT Authentication

Authentication uses:

HTTP Bearer Authentication

NOT OAuth2 Password Flow.

JWT contains:

sub
email
role
type
exp

Protected endpoints use:

get_current_active_user()

Never duplicate authentication logic.

---

# Completed Features

Identity v1 is complete.

Implemented:

✔ User Registration

✔ User Login

✔ Password Hashing (Argon2)

✔ JWT Access Tokens

✔ JWT Refresh Tokens

✔ HTTP Bearer Authentication

✔ Protected Routes

✔ GET /users/me

✔ Dependency Injection

✔ Repository Pattern

✔ Global Exception Handling

✔ MongoDB Integration

✔ Base Repository

✔ Base Document

---

# Current Folder Structure

identity/

    api/

        router.py

        user_router.py

    models/

        user.py

        role.py

    repositories/

        user_repository.py

    schemas/

        register_request.py

        login_request.py

        login_response.py

        token_payload.py

        user_response.py

    services/

        auth_service.py

        jwt_service.py

        password_service.py

    dependencies.py

    exceptions.py

---

# Coding Standards

Always follow these conventions.

- Use async/await.
- Use type hints everywhere.
- Use docstrings.
- Use dependency injection.
- Never duplicate logic.
- Keep routers thin.
- Keep services focused.
- Repositories only perform persistence.
- Prefer reusable methods over duplicated code.

---

# Testing Strategy

Every feature should be developed in this order:

Feature

↓

Manual Test

↓

Pytest

↓

Git Commit

Every new module should include tests.

---

# Git Workflow

Each completed feature receives its own commit.

Examples:

feat(identity): implement user registration

feat(identity): implement JWT authentication

feat(portfolio): create portfolio CRUD

fix(identity): resolve JWT validation bug

---

# Current Status

Identity module is complete.

Authentication is production-ready.

The backend is stable.

The frontend can authenticate users.

The next module should be Portfolio.

---

# Next Development Phase

Portfolio Module

Implement in this order.

1.

Portfolio Model

↓

Portfolio Repository

↓

Portfolio Service

↓

Portfolio API

↓

Tests

2.

Portfolio CRUD

Create Portfolio

List Portfolios

Get Portfolio

Update Portfolio

Delete Portfolio

3.

Portfolio Holdings

Add Holding

Remove Holding

Update Holding

4.

Transactions

Buy

Sell

Dividend

Cash Deposit

Cash Withdrawal

5.

Dashboard

Portfolio Summary

Total Value

Daily Gain

Allocation

Performance

6.

Analytics

Asset Allocation

Sector Allocation

Country Allocation

Performance Metrics

7.

AI Integration

Portfolio Insights

Risk Analysis

Investment Suggestions

Natural Language Portfolio Queries

---

# Development Workflow

Continue exactly as in Phase 1.

Explain architecture before writing code.

Provide production-ready code only.

Provide complete files instead of snippets.

Test every feature immediately.

Commit after each completed feature.

Avoid temporary implementations.

Prefer long-term maintainability over shortcuts.

Refactor only when it improves architecture.

Always think about scalability.

---

# Long-Term Vision

AegisAI should eventually support:

- Portfolio Management
- AI Financial Advisor
- Document Intelligence
- Financial News Analysis
- Earnings Analysis
- Stock Watchlists
- Risk Engine
- Goal Tracking
- Tax Reports
- Multi-user SaaS
- Subscription Plans
- Admin Dashboard
- API Integrations