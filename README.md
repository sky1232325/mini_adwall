# Mini Ad Wall

A pure frontend mini ad wall application built with React, TypeScript, Vite, and Ant Design.

## Features

- **Ad List**: Display ads sorted by a custom bidding ranking algorithm.
- **Create Ad**: Add new ads with title, publisher, content, landing page, and price.
- **Edit Ad**: Modify existing ads.
- **Copy Ad**: Duplicate an existing ad to create a new one quickly.
- **Delete Ad**: Remove ads.
- **Click Tracking**: Clicking an ad opens the landing page and increments the click count, affecting the ranking.
- **Persistence**: Data is stored in `localStorage`.

## Ranking Logic

The ads are sorted based on a score calculated as:
`Score = Price + (Price * Clicks * 0.42)`

## Tech Stack

- React
- TypeScript
- Vite
- Ant Design
- UUID

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run development server:
   ```bash
   npm run dev
   ```

3. Build for production:
   ```bash
   npm run build
   ```
