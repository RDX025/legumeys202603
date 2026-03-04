# Kindergarten Legume Nature Study Website (MVP)

This is an MVP website designed for a kindergarten nature curriculum focusing on Chinese legume plants.

## Features
- **Home**: Introduction to the project.
- **Ecology**: Information about Soybean, Mung bean, Broad bean, and Edamame (Growth cycle, conditions).
- **Activities**: Step-by-step guides for Tofu making, Sprouting experiments, and Bean Art.
- **Medicine & Resources**: Nutrition facts, safety tips, and teaching goals.

## Tech Stack
- **Frontend**: React (Create React App)
- **Backend**: Express (Mock API, no Database required for this MVP)

## How to Run
1.  Navigate to the project directory:
    ```bash
    cd kindergarten-legume-app
    ```
2.  Install dependencies (if not already installed):
    ```bash
    npm install
    cd client && npm install
    cd ../server && npm install
    ```
3.  Start the application (runs both client and server):
    ```bash
    npm start
    ```
4.  Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure
- `client/`: React frontend.
- `server/`: Express backend (Mock data in `routes/content.js`).
