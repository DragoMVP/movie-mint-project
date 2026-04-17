# Online Movie Ticket Booking System

Production-style MERN stack major project for university submission with:

- JWT authentication with user/admin roles
- Movie browsing and show discovery
- Seat grid with available, locked, selected, and booked states
- Mock payment flow with optional Stripe Payment Intent support
- Admin management for movies, theaters, shows, bookings, and analytics

## Project Structure

```text
.
|-- backend
|   |-- src
|   |   |-- config
|   |   |-- controllers
|   |   |-- middleware
|   |   |-- models
|   |   |-- routes
|   |   |-- seed
|   |   `-- utils
|-- frontend
|   |-- public
|   `-- src
|       |-- components
|       |-- context
|       |-- hooks
|       |-- pages
|       |-- services
|       `-- styles
`-- docker-compose.yml
```

## Backend Setup

1. Copy `backend/.env.example` to `backend/.env`
2. Set `MONGO_URI`, `JWT_SECRET`, and optional Stripe keys
3. Install dependencies:

```bash
cd backend
npm install
```

4. Start the backend:

```bash
npm run dev
```

5. Seed demo data:

```bash
npm run seed
```

Demo credentials after seeding:

- Admin: `admin@example.com` / `admin123`
- User: `user@example.com` / `user123`

## Frontend Setup

1. Copy `frontend/.env.example` to `frontend/.env`
2. Install dependencies:

```bash
cd frontend
npm install
```

3. Start the frontend:

```bash
npm run dev
```

## Docker Deployment

1. Create `backend/.env`
2. Run:

```bash
docker compose up --build
```

Frontend runs on `http://localhost:5173` and backend on `http://localhost:5000`.

## API Highlights

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/movies`
- `POST /api/movies`
- `GET /api/shows`
- `POST /api/shows`
- `GET /api/shows/:id/seats`
- `POST /api/shows/:id/seats/lock`
- `POST /api/bookings`
- `GET /api/bookings/user`
- `POST /api/payment`
- `GET /api/analytics`

## Notes

- Default payment mode is mock and returns a successful payment reference for demos.
- Stripe can be enabled by setting `PAYMENT_PROVIDER=stripe` and a valid `STRIPE_SECRET_KEY`.
- Seat locking uses a time-based lock window from `SEAT_LOCK_MINUTES`.
- Real-time seat sync can be added later with Socket.io on top of the current lock mechanism.
