# Weather Assignment

## Description

This project is a Weather Web/API application with authentication & authorization (Auth0).  
It fetches weather data from OpenWeatherMap and displays it in a responsive frontend.  
Part 2 adds Auth0 login, multi-factor authentication, and protected backend routes.

---

## Features

- Fetches and displays weather information for multiple cities.
- Displays city name, weather condition, and temperature.
- Implements 5-minute caching to reduce redundant API calls.
- Auth0 authentication for secure access.
- Multi-factor authentication (Email OTP) enabled.
- Only pre-registered users can log in.

---

## Technologies Used

- **Frontend:** React, Axios, Auth0 React SDK
- **Backend:** Node.js, Express, Axios, CORS, dotenv
- **Authentication:** Auth0 (JWT, MFA)
- **API:** OpenWeatherMap API

---
## Project Structure
weather-assignment/
│
├── backend/
│ ├── server.js
│ ├── cities.json
│ ├── package.json
│ └── .env
│
├── frontend/
│ ├── src/
│ │ ├── App.js
│ │ ├── index.js
│ │ └── components/
│ │ └── WeatherDashboard.js
│ ├── package.json
│ └── .env
│
└── README.md

## Setup Instructions

### 1. Backend

1. Navigate to the backend folder:

```bash
cd backend
npm install

Create a .env file with the following:

PORT=3001
OPENWEATHER_API_KEY=YOUR_OPENWEATHER_KEY
AUTH0_DOMAIN=your-tenant.auth0.com
AUTH0_AUDIENCE=https://fidenz-weather-api


Start the backend server:

node server.js


Backend runs on http://localhost:3001.

API endpoints:

/api/cities → returns the list of cities.

/api/weather/:cityId → returns weather for a city (requires Auth0 token).

Frontend Setup

Navigate to the frontend folder:

cd frontend


Install dependencies:

npm install


Create a .env file with the following:

REACT_APP_AUTH0_DOMAIN=your-tenant.auth0.com
REACT_APP_AUTH0_CLIENT_ID=YOUR_SPA_CLIENT_ID
REACT_APP_AUTH0_AUDIENCE=https://fidenz-weather-api
REACT_APP_API_BASE=http://localhost:3001


Start the frontend:

npm start


Frontend runs on http://localhost:3000.

Usage

Open your browser and go to http://localhost:3000.

Click Login to authenticate via Auth0.

After login, the list of cities is displayed.

Click Get Weather for any city to fetch weather data.

Weather data will indicate if it was served from cache or fetched fresh.

Auth0 Setup Notes

Only pre-registered users can log in.

Test User:

Email: careers@fidenz.com

Password: Pass#fidenz

Multi-factor authentication enabled via email OTP.

SPA frontend and backend API must be correctly configured with Auth0 domain, client ID, and audience.

Make sure callback URLs in Auth0 match http://localhost:3000.

Notes

Cached weather data expires after 5 minutes.

Ensure cities.json is present in the backend folder.

Follow proper callback URLs in Auth0 settings to avoid login errors.

Clean coding practices followed throughout the project.

Repository Submission

Ensure the repository is accessible to:

kanishka.d@fidenz.com

srimal.w@fidenz.com

narada.a@fidenz.com

Include proper commit history and documentation.


---

If you want, I can also **make a shorter, more visually appealing README with badges and command highlights** for a professional submission look.  

Do you want me to do that?