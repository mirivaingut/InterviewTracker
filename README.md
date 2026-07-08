# InterviewTracker

A modern, full-stack application built to help job seekers stay organized, focused, and in control of their interview journey.

InterviewTracker is more than a simple to-do list — it is a thoughtful product experience designed around one real pain point: managing the chaos of job applications, interviews, and follow-ups in one place.

## Why this project matters

In today’s job market, candidates often juggle dozens of applications, multiple deadlines, and scattered communication threads. InterviewTracker brings that process into a single, polished workspace where users can track opportunities, monitor progress, and maintain momentum.

This project reflects strong product thinking, modern engineering practices, and a clean user experience — all important qualities for both end users and technical teams.

## What this app does

- Centralized tracking for job applications
- A dashboard experience that makes progress feel visible and motivating
- Secure authentication flow with JWT and GitHub OAuth support
- A responsive, modern UI designed for both desktop and mobile use
- A scalable architecture that separates frontend and backend responsibilities clearly

## Core features

### Smart application tracking
Users can manage applications with key information such as company, position, status, and next steps.

### Dashboard experience
The interface is designed to feel energetic and useful, with a modern layout that highlights progress and momentum.

### Secure authentication
The platform includes authentication mechanisms built with Spring Security, JWT-based token handling, and OAuth integration for a smoother login experience.

### Multi-language support
The UI is prepared for internationalization, making the product more adaptable and user-friendly.

## Tech stack

### Backend
- Java 17
- Spring Boot 3
- Spring Security
- Spring Data JPA
- JWT authentication
- PostgreSQL / H2 support

### Frontend
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Mantine UI
- Framer Motion
- React Router
- i18next

## Architecture overview

The project follows a clean full-stack structure:

- Frontend: interactive React application with a polished user experience
- Backend: REST API built with Spring Boot and secure authentication
- Data layer: JPA entities and repositories for persistent application records

This separation makes the app easier to maintain, extend, and evolve into a more complete product over time.

## Project structure

```text
backend/     # Spring Boot API and business logic
frontend/    # React + TypeScript UI
```

## Getting started

### Backend
```bash
cd backend
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## What makes this project stand out

This project combines three things that matter a lot in modern software development:

1. Real user value — it solves a practical problem for job seekers.
2. Strong technical execution — modern stack, secure auth, and clean architecture.
3. Product polish — the experience feels intentional, modern, and easy to build on.

## Future direction

The next steps for this project include:

- richer interview and communication tracking
- improved analytics and progress insights
- better CRUD workflows for applications and interviews
- expanded automation and reminders
- deeper testing and production readiness

## Summary

InterviewTracker is a full-stack project that demonstrates both technical capability and product-minded thinking. It is a strong example of building a useful, modern application from idea to experience — with a clear focus on solving a real-world problem.

If you are looking for a project that combines clean architecture, modern frontend design, and practical backend engineering, InterviewTracker is a strong example of that vision.
