# Uber Clone

A full-stack Uber Clone application built with Node.js, Express, MongoDB, and React (Vite).

## Project Structure

```
├── Backend/        # Express REST API, MongoDB models, Maps/Rides services
└── Frontend/       # React + Vite application with Tailwind CSS and GSAP animations
```

## Features

- **Authentication**: JWT-based authentication for both Users and Captains (Drivers) with protected routes.
- **Location Suggestions & Geocoding**: Autocomplete and coordinates search powered by Nominatim and Photon.
- **Routing & Distance Calculation**: Distance, duration, and fare estimations using OSRM.
- **Ride Booking Flow**: Vehicle selection (Car, Auto, Motorcycle), fare estimation, and ride lifecycle management.
- **Interactive UI**: Animated panels with GSAP and responsive layouts with Tailwind CSS.

## Getting Started

### 1. Backend Setup

```bash
cd Backend
npm install
cp .env.example .env
npm start
```

### 2. Frontend Setup

```bash
cd Frontend
npm install
cp .env.example .env
npm run dev
```

## Environment Variables

Refer to `Backend/.env.example` and `Frontend/.env.example` for the required environment configuration.
