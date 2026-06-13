# Mini Booking Management System

A co-working space booking management system built with Laravel (API) and React (SPA).

## Tech Stack

- **Backend:** Laravel 12, PHP 8.4, SQLite, Laravel Sanctum
- **Frontend:** React 18, Vite 5, Axios, React Hook Form

## How to Run

### Prerequisites

- PHP 8.2+ with SQLite extension
- Composer
- Node.js 18+
- npm

### Backend Setup

```bash
cd booking-system

# Install dependencies
composer install

# Configure environment
cp .env.example .env
php artisan key:generate

# Run migrations and seed sample data
php artisan migrate --seed

# Start the API server
php artisan serve --port=8001
```

The API will be available at `http://127.0.0.1:8001/api`.

**Default admin credentials:**
- Email: `admin@example.com`
- Password: `password`

### Frontend Setup

```bash
cd booking-system/frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The frontend will be available at `http://localhost:5173`.

## API Endpoints

| Method | Endpoint                    | Description              | Auth |
|--------|-----------------------------|--------------------------|------|
| POST   | `/api/login`                | Login & get token        | No   |
| POST   | `/api/logout`               | Revoke current token     | Yes  |
| GET    | `/api/rooms`                | List all rooms           | Yes  |
| GET    | `/api/rooms/{id}/bookings`  | List bookings for a room | Yes  |
| POST   | `/api/bookings`             | Create a new booking     | Yes  |
| DELETE | `/api/bookings/{id}`        | Delete a booking         | Yes  |

## Design Decisions

### Backend Architecture

- **Repository Pattern:** `RoomRepository` and `BookingRepository` abstract database queries from business logic, making the code testable and the data layer swappable.
- **Service Layer:** `BookingService` encapsulates business rules (overlap validation) and orchestrates repository calls, keeping controllers thin.
- **Form Requests:** `StoreBookingRequest` handles validation declaratively, including checking that `start_time < end_time` and that `room_id` exists.
- **Overlap Prevention:** Handled at the service layer by querying for any existing booking where `start_time < new_end AND end_time > new_start` for the same room.
- **API Resources:** `RoomResource` and `BookingResource` provide a consistent, controlled JSON response format.
- **Sanctum Authentication:** Token-based auth via `Laravel Sanctum`. Users obtain a token via `/api/login` and include it as a Bearer token in subsequent requests.

### Frontend Architecture

- **React Context API** (`BookingContext`) manages global state (auth, rooms, bookings) with `useReducer` for predictable state transitions.
- **React Hook Form** handles form validation with minimal re-renders.
- **Axios interceptors** automatically attach auth tokens and handle 401 responses.
- **Responsive design** with CSS — sidebar collapses to horizontal scroll on mobile.

### Database

- **SQLite** is used by default for zero-config local development. Switch to MySQL/PostgreSQL by updating `.env`.
- A composite index on `(room_id, start_time, end_time)` optimizes the overlap check query.
