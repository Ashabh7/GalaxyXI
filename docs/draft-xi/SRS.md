# DRAFT XI
## Software Requirements Specification (SRS)

**Version:** 1.0  
**Status:** Initial Draft  
**Product Type:** Football Draft & Simulation Game

---

## 1. Project Overview

Draft XI is a single-player football drafting and league simulation game.

Users build an eleven-player football squad by selecting players from randomly generated football clubs.

After completing their squad, users compete against AI-controlled clubs in a simulated 38-match league.

The long-term vision is to integrate Draft XI into a larger football gaming platform that will also feature a Soccer Manager game.

## 2. Project Objectives

1. Develop an interactive football drafting game.
2. Implement a dynamic player selection system.
3. Build a football squad formation system.
4. Develop a match simulation engine.
5. Simulate a complete 38-match league.
6. Display comprehensive league statistics and results.
7. Design reusable infrastructure for future football games.

## 3. Game Rules

### 3.1 Draft Initialization

- The user starts a new draft.
- The user selects a football formation.
- The system initializes an empty squad.
- The system randomly selects a football club.

### 3.2 Player Selection

- The system displays eligible players belonging to the selected club.
- The user can select any eligible player.
- Selected players are added to the squad.
- The same club may appear multiple times.
- A player cannot be selected more than once in the same draft.
- The process continues until all eleven positions are filled.

### 3.3 Squad Completion

- The completed squad must contain eleven players.
- Every player must occupy a valid formation position.
- The system calculates squad ratings.
- The user can review the completed lineup.

### 3.4 League Simulation

- The completed squad enters a simulated 38-match league.
- Other clubs are controlled by AI.
- Match results are generated using the match simulation engine.
- League standings are calculated automatically.

### 3.5 Results

The system displays:

- Final league position.
- Matches played.
- Wins, draws and losses.
- Goals scored.
- Goals conceded.
- Goal difference.
- Total points.
- Top-performing players.
- Match history.

## 4. Functional Requirements

| ID | Requirement |
|---|---|
| FR-01 | Users can start a new draft. |
| FR-02 | Users can select a formation. |
| FR-03 | The system randomly selects clubs. |
| FR-04 | The system displays eligible players. |
| FR-05 | Users can select any eligible player. |
| FR-06 | Clubs can appear repeatedly. |
| FR-07 | Duplicate player selections are prevented. |
| FR-08 | The system maintains squad positions. |
| FR-09 | The system calculates squad ratings. |
| FR-10 | The system generates league fixtures. |
| FR-11 | The system simulates football matches. |
| FR-12 | The system calculates league standings. |
| FR-13 | Users can view their final results. |

## 5. Non-Functional Requirements

### Performance
- API responses should be efficient.
- Database queries should be optimized.
- Match simulation should complete within a reasonable time.

### Security
- Server-side validation is mandatory.
- Users must not manipulate player selections or match results through frontend modifications.
- Authentication will be introduced when account functionality is implemented.

### Reliability
- Draft progress should be preserved when persistence is implemented.
- Duplicate selections must be prevented.
- League calculations must remain consistent.

### Maintainability
- Business logic should be separated into independent modules.
- Database access should be separated from business logic.
- The match simulation engine should be reusable.

### Scalability
- The architecture should support future multiplayer functionality.
- Shared player and club data should be reusable across game modes.
- The architecture should allow future real-time progression.

## 6. Proposed Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Backend | Node.js |
| Framework | Express.js |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT |
| Testing | Jest / Supertest |
| API Testing | Postman |
| Version Control | Git / GitHub |

## 7. Initial Database Entities

- User
- Club
- Player
- Formation
- Draft
- DraftSelection
- League
- Fixture
- MatchResult

Detailed attributes, relationships, constraints and indexes will be defined in the database design document.

## 8. Future Expansion

### Draft XI
- Multiple draft modes.
- Different league formats.
- Historical draft records.
- Competitive leaderboards.

### Soccer Manager
- Club management.
- Player transfers.
- Contracts.
- Training.
- Finances.
- AI managers.
- Season progression.

### Multiplayer
- Shared football worlds.
- Multiple human managers.
- Shared transfer markets.
- Multiplayer competitions.
- Real-time progression.

### Monetization
- Free initial world.
- Paid additional worlds.
- Premium features where appropriate.

## 9. Development Milestones

1. Requirements and architecture.
2. Database design.
3. Backend initialization.
4. Football data management.
5. Draft engine.
6. Squad management.
7. Match simulation.
8. League simulation.
9. Frontend implementation.
10. Integration and testing.
11. Deployment.

---

**Document status:** Initial specification.  
**Future changes:** All significant changes will be documented and versioned.