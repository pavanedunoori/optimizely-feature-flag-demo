# Optimizely Feature Flag Demo (React + Node + GraphQL)

A minimal full-stack feature flag system inspired by **Optimizely Feature Experimentation**.

This project demonstrates how modern applications evaluate and manage feature flags using:

- **React** frontend
- **Node.js + GraphQL** decision layer
- **Mock Optimizely service** (drop-in replaceable with real SDK)

---

## Architecture

React UI → GraphQL API → Feature Flag Service → Boolean decision

The frontend never evaluates flags directly.  
All feature decisions are centralized on the **server**, matching real Optimizely production patterns.

---

## Features

- Query feature flag state via GraphQL
- Toggle feature flags at runtime (admin simulation)
- Clean separation of UI, API, and flag evaluation
- Easily replace mock service with real Optimizely SDK

---

## Run locally

### 1. Start backend

```bash
cd server
npm install
node index.js

Graphql rus at http://localhost:4000/graphql

2. Start frontend
cd client
npm install
npm run dev


App runs at:

http://localhost:5173
