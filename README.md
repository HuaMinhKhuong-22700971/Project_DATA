# Fullstack CRUD App (Node.js + React + MongoDB)

## Requirements covered
- View list data: no login required (`GET /api/items` is public).
- View detail / Create / Edit / Delete: login required (JWT).
- Owner authorization: only item owner can edit/delete item.
- Deployment: 3 Docker containers (`frontend`, `backend`, `mongo`).

## Project structure
- `backend/`: Node.js + Express + MongoDB + JWT.
- `frontend/`: React (Vite) + protected routes.
- `docker-compose.yml`: multi-container deployment.

## Run with Docker
1. Create env file from template:
```bash
cp .env.example .env
```
2. Set `JWT_SECRET` in `.env` to a strong random value.
3. Start all services:
```bash
docker compose up --build
```

After startup:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api
- MongoDB: mongodb://localhost:27017

## Main API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/items` (public)
- `GET /api/items/:id` (protected)
- `POST /api/items` (protected)
- `PUT /api/items/:id` (protected + owner only)
- `DELETE /api/items/:id` (protected + owner only)

## Security improvements
- Input validation for auth and item payloads.
- Invalid `ObjectId` now returns `400` instead of `500`.
- `JWT_SECRET` is no longer hard-coded in `docker-compose.yml`.
- Backend fails fast if required env vars are missing.

## Suggested evidence for submission
- Screenshot list page without login.
- Screenshot login/register page.
- Screenshot detail/create/edit/delete after login.
- Screenshot owner cannot edit/delete other user's item.
- `docker ps` showing 3 running containers.
