Crypto Dashboard




<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/eebe9a4b-0f10-4cc3-aaea-13169a494855" />

<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/2fadb950-7ef4-4e90-b3a7-0e40f6b92fdf" />



A small, production-like crypto dashboard built with React.js and Node.js that fetches live cryptocurrency market data from the CoinGecko API. This project displays all coins with detailed info, trending coins, top gainers, top volume, and more, with search and sorting features.

Table of Contents

Demo

Features

Tech Stack

Getting Started

Folder Structure

Design Patterns

Future Improvements

Demo

Include your hosted link here (Netlify/Vercel)
Example: Crypto Dashboard Demo

Features

All Coins View

Displays rank, name, symbol, coin logo, price, 24h change, market cap, and volume.

Pagination and sorting by price, market cap, 24h change, and volume.

Search coins by name or symbol.

Highlights Section

Top Gainers (24h)

Top Losers (24h)

Highest Volume

Trending Coins

Easy to extend with new custom highlights

Resilience & UX

Loading spinners and skeletons

User-friendly error messages

Empty states for no results

Performance

Caching to prevent rate-limit errors

Debounced search input

Tech Stack

Frontend: React.js, Axios, Tailwind CSS (optional)

Backend: Node.js, Express.js

API: CoinGecko API (live cryptocurrency data)

Tools: Git, VSCode

Getting Started

Clone the repo:

git clone https://github.com/Chethan-Gondrala/Crypto-Dashboard.git
cd Crypto-Dashboard


Setup Backend:

cd backend
npm install
cp .env.example .env
# Add your CoinGecko API key in .env if required
npm start


Setup Frontend:

cd ../frontend
npm install
npm start


Open http://localhost:3000
 to view the dashboard.

Folder Structure
Crypto-Dashboard/
│
├─ backend/
│  ├─ routes.js       # API routes
│  ├─ server.js       # Express server
│  └─ .env.example    # Sample environment variables
│
├─ frontend/
│  ├─ src/
│  │  ├─ api/
│  │  │  └─ coinGecko.js    # API calls
│  │  ├─ components/
│  │  │  └─ HighlightSection.js
│  │  ├─ pages/
│  │  └─ App.js
│
└─ README.md

Design Patterns Used

Repository/Service Pattern: Backend API calls centralized in routes.js

Adapter Pattern: Mapping CoinGecko API responses to frontend-friendly objects

State Management: React hooks (useState, useEffect) for UI updates

Debouncing: Avoid excessive API calls for search

Caching: Simple in-memory caching to reduce API calls and avoid rate limits

Assumptions & Notes

CoinGecko free tier API may require caching and debouncing to prevent rate-limit errors.

Images/logos are pulled from CoinGecko API.

Pagination implemented in /coins endpoint.

Search supports name or symbol, returning relevant market data.

Future Improvements

Add real-time updates using WebSockets for live pricing

Implement dark/light mode toggle

Add 7-day or 30-day performance charts

Improve caching with Redis or local storage

Add unit tests and integration tests

API Key Instructions

Sign up for a CoinGecko API key: https://www.coingecko.com/en/api

Add it to backend/.env as:

COINGECKO_API_KEY=your_api_key_here


.env.example is provided as a reference. Do not commit real keys.
