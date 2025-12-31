Full project ready. Run backend, scraper, updater, and frontend as instructed

This project is structured to clearly demonstrate full-stack development capability across data extraction, backend API design, automation scripting, and frontend integration. The backend is built with Node.js, Express, and MongoDB, and includes a scraper that programmatically extracts the five oldest articles from the BeyondChats blog. Data is stored in a clean schema, and complete CRUD APIs are implemented to support further processing.

The Phase 2 automation script showcases external data gathering and content transformation. It fetches articles through the backend API, performs Google Search queries based on article titles, captures the first two relevant blog URLs, and scrapes their main content. An LLM step is simulated to show the intended workflow for content refinement, and the updated articles—along with cited reference URLs—are published back into the system using the same CRUD APIs.

The frontend is a lightweight React application built with Vite. It consumes the backend API and presents both original and updated articles in a simple, responsive layout designed for clarity and usability. Code is organized to maintain separation of concerns, making the project easy to understand, run, and extend.

This implementation focuses on correctness, readability, and demonstrating the full lifecycle of data: scraping, storage, transformation, API distribution, and UI presentation.
