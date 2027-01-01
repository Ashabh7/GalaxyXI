# DRAFT XI
## System Architecture Document

**Version:** 1.0  
**Status:** Initial Draft  
**Architecture Pattern:** Modular Monolith  
**Product:** GalaxyXI — Draft XI

---

## 1. Architecture Overview

Draft XI follows a client-server architecture.

The frontend communicates with the backend through REST APIs. The backend handles game logic, validates user actions, processes game operations and communicates with the PostgreSQL database.

The application uses a modular monolithic backend architecture, keeping related responsibilities separated within a single backend application.

### 1.1 High-Level Architecture

```text
                 USER
                   |
                   v
            REACT FRONTEND
                   |
                   | HTTP / REST API
                   v
            EXPRESS BACKEND
                   |
          CONTROLLER LAYER
                   |
          BUSINESS LOGIC LAYER
             /           \
            v             v
       DRAFT ENGINE   MATCH ENGINE
            \             /
             v           v
              DATA ACCESS
                   |
                   v
              POSTGRESQL
```

### 1.2 Architecture Responsibilities

| Component | Responsibility |
|---|---|
| React | User interface and interactions |
| REST API | Communication between frontend and backend |
| Express | HTTP request handling |
| Controllers | Request validation and response handling |
| Business Logic | Application rules and operations |
| Draft Engine | Club selection and player drafting |
| Match Engine | Football match simulation |
| Data Access | Database queries and persistence |
| PostgreSQL | Persistent application data |

---

## 2. Frontend Architecture

**Technologies:** React, TypeScript and Tailwind CSS.

The frontend is responsible for displaying game information and collecting user interactions.

### Main Responsibilities

- Display the game interface.
- Allow users to select formations.
- Display randomly selected clubs.
- Display available players.
- Allow player selection.
- Display the completed squad.
- Display match results.
- Display league standings and statistics.

### Proposed Structure

```text
frontend/
├── src/
│   ├── components/
│   ├── pages/
│   ├── features/
│   │   ├── draft/
│   │   ├── squad/
│   │   └── league/
│   ├── services/
│   ├── hooks/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
└── tsconfig.json
```

Frontend components will be organized around their responsibilities.

The services directory will handle communication with backend APIs.

---

## 3. Backend Architecture

**Technologies:** Node.js, Express.js, TypeScript, Prisma and PostgreSQL.

The backend is responsible for application processing, game rules, validation and database operations.

### 3.1 Backend Layers

#### A. Routes

Define API endpoints and connect them to their respective controllers.

#### B. Controllers

Handle incoming HTTP requests and outgoing responses.

Controllers should not contain complex game logic.

#### C. Services

Coordinate application operations and implement business rules.

#### D. Game Engines

Contain specialized game logic.

- Draft Engine
- Squad Rating Engine
- Match Engine
- League Engine

#### E. Data Access Layer

Handles database queries and persistence through Prisma.

### 3.2 Proposed Structure

```text
backend/
├── src/
│   ├── config/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── engines/
│   │   ├── draft/
│   │   ├── squad/
│   │   ├── match/
│   │   └── league/
│   ├── repositories/
│   ├── middleware/
│   ├── utils/
│   ├── types/
│   ├── app.ts
│   └── server.ts
├── prisma/
│   └── schema.prisma
├── tests/
├── package.json
└── tsconfig.json
```

---

## 4. Core Game Components

### 4.1 Draft Engine

Responsible for managing the drafting process.

Responsibilities:

- Initialize new drafts.
- Randomly select clubs.
- Retrieve eligible players.
- Validate player selections.
- Prevent duplicate selections.
- Track draft progress.
- Determine when the squad is complete.

The Draft Engine must enforce game rules independently of frontend validation.

### 4.2 Squad Rating Engine

Responsible for evaluating completed squads.

Potential rating categories:

- Goalkeeping.
- Defence.
- Midfield.
- Attack.
- Overall squad rating.

The exact rating formulas will be defined during game logic design.

### 4.3 Match Engine

Responsible for simulating individual football matches.

Potential simulation factors:

- Team ratings.
- Player attributes.
- Formation.
- Position suitability.
- Team strength.
- Random match events.

The simulation algorithm will be designed separately before implementation.

### 4.4 League Engine

Responsible for managing the league competition.

Responsibilities:

- Generate league fixtures.
- Manage match progression.
- Coordinate match simulations.
- Calculate league standings.
- Maintain team statistics.
- Determine final league positions.

---

## 5. Database Architecture

**Database:** PostgreSQL  
**ORM:** Prisma

PostgreSQL will store persistent game information.

### Initial Entities

| Entity | Purpose |
|---|---|
| User | User accounts |
| Club | Football club information |
| Player | Player information and attributes |
| Formation | Available formations |
| Draft | Draft session information |
| DraftSelection | Players selected during a draft |
| League | League information |
| Fixture | Scheduled league matches |
| MatchResult | Simulated match results |

### Database Responsibilities

- Maintain relationships between entities.
- Enforce data integrity.
- Prevent duplicate player selections.
- Preserve draft progress.
- Store match results.
- Maintain league statistics.

Detailed database relationships, attributes, constraints and indexes will be documented separately.

---

## 6. API Communication

The frontend and backend communicate through REST APIs using HTTP.

Example request:

```http
POST /api/drafts/:draftId/selections
```

Example request body:

```json
{
  "playerId": "player_101"
}
```

### Request Flow

```text
React Frontend
      |
      v
Express Route
      |
      v
Controller
      |
      v
Service / Game Engine
      |
      v
Repository
      |
      v
PostgreSQL
```

The backend validates every important operation before modifying persistent data.

The exact API endpoints and request/response formats will be documented in a separate API specification.

---

## 7. Data Flow

### 7.1 Draft Creation

1. User selects a formation.
2. Frontend sends a draft creation request.
3. Backend validates the formation.
4. Draft Engine initializes the draft.
5. Draft information is stored in PostgreSQL.
6. Backend returns the created draft information.

### 7.2 Player Selection

1. User selects a player.
2. Frontend sends the player ID to the backend.
3. Backend verifies the draft and selection.
4. Draft Engine validates eligibility and duplicate selection rules.
5. Database constraints provide an additional integrity guarantee.
6. The selection is saved.
7. Updated draft information is returned.

### 7.3 League Simulation

1. Draft Engine confirms squad completion.
2. Squad Rating Engine calculates squad ratings.
3. League Engine generates fixtures.
4. Match Engine simulates individual matches.
5. Results are stored in PostgreSQL.
6. League Engine calculates standings.
7. Frontend displays league results.

---

## 8. Security and Reliability

### Security

- Validate important operations on the backend.
- Never trust frontend-provided game results.
- Prevent unauthorized access to user data.
- Use database constraints for data integrity.
- Introduce authentication when account functionality is implemented.

### Reliability

- Preserve draft progress.
- Use database transactions for operations that require multiple related changes.
- Handle failed API requests consistently.
- Prevent duplicate selections even under concurrent requests.
- Ensure league statistics remain consistent with match results.

---

## 9. Testing Strategy

| Testing Type | Purpose |
|---|---|
| Unit Testing | Test individual functions and game logic |
| Integration Testing | Test communication between modules |
| API Testing | Verify endpoints and responses |
| Database Testing | Verify relationships and constraints |
| Game Logic Testing | Verify draft and match rules |
| End-to-End Testing | Test complete gameplay workflows |

Proposed tools:

- Jest
- Supertest
- Postman

---

## 10. Future Architecture Considerations

The initial architecture will focus on a single-player Draft XI experience.

Future development may introduce:

- Shared football data across GalaxyXI games.
- Integration with Soccer Manager.
- Multiplayer functionality within Soccer Manager.
- Real-time game progression.
- Background processing for large simulation workloads.

These capabilities will be introduced when required rather than adding unnecessary infrastructure to the initial release.

---

## 11. Architecture Decisions

| Decision | Selected Approach |
|---|---|
| Application architecture | Client-server |
| Backend architecture | Modular monolith |
| Frontend | React + TypeScript |
| Backend | Node.js + Express.js |
| Communication | REST API |
| Database | PostgreSQL |
| ORM | Prisma |
| Game logic | Separate engines |
| Database access | Repository layer |
| Testing | Jest + Supertest |

---

**Document Status:** Initial architecture specification.  
**Future Changes:** Significant architecture changes will be documented and versioned.