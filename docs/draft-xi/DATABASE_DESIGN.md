# DRAFT XI
## Database Design Document

**Version:** 1.0  
**Status:** Initial Draft  
**Database:** PostgreSQL  
**ORM:** Prisma

---

## 1. Overview

This document defines the database structure for Draft XI.

The database will manage user information, football data, drafting sessions, squad selections, league competitions and match results.

The initial database design will use a relational database model with PostgreSQL.

## 2. Initial Database Entities

| Entity | Responsibility |
|---|---|
| User | Stores user account information |
| Club | Stores football club information |
| Player | Stores player information and attributes |
| Formation | Stores available football formations |
| Draft | Represents a drafting session |
| DraftSelection | Records players selected during a draft |
| League | Represents a league competition |
| Fixture | Represents scheduled league matches |
| MatchResult | Stores match outcomes |
| LeagueTeam | Represents a team participating in a league |

## 3. Initial Entity Relationships

### User and Draft
- One user can create multiple drafts.
- Each draft belongs to one user.

### Formation and Draft
- One formation can be used by multiple drafts.
- Each draft uses one formation.

### Club and Player
- One club can have multiple players.
- Each player belongs to a club in the initial model.

### Draft and DraftSelection
- One draft contains multiple player selections.
- Each selection belongs to one draft.

### Player and DraftSelection
- One player can appear in multiple different drafts.
- A player can only be selected once within the same draft.

### Draft and League
- One completed draft generates one league.

### League and LeagueTeam
- One league contains multiple participating teams.
- Each league team belongs to one league.

### LeagueTeam and Fixture
- A league team can participate in multiple fixtures.
- Each fixture contains two participating teams.

### Fixture and MatchResult
- Each completed fixture has one match result.
- A fixture may have no result before simulation.

## 4. Database Integrity

The database must enforce:

- Unique player selection within the same draft.
- Valid foreign-key relationships.
- Valid league participants.
- Valid fixture relationships.
- Consistent match results.

Database transactions should be used for operations involving multiple related database changes.

## 5. Pending Design Decisions

The following details will be finalized during schema design:

- Exact attributes for each entity.
- Primary and foreign keys.
- Required and optional fields.
- Database constraints.
- Indexes.
- League participant structure.
- Player position representation.
- Formation position representation.
- Match statistics storage.
- Draft and league persistence rules.

## 6. Technology

- PostgreSQL
- Prisma ORM

---

**Document Status:** Initial database design.