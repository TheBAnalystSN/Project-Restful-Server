# Movie Finder API

## Overview

The Movie Finder API is a RESTful backend service built with Node.js and Express. It acts as an intermediary between a client application and the OMDb (Open Movie Database) API, providing movie search results and detailed movie information.

This project demonstrates core backend development skills including routing, controller separation, external API integration, and secure configuration management.

---

## Features

- Search for movies by title

- Retrieve detailed movie information by IMDb ID
- RESTful API design
- Secure API key handling using environment variables

---

## Technologies Used

- Node.js
- Express.js
- Axios
- Dotenv

---

## Installation & Setup

1. Clone the repository
2. Navigate into the project directory
3. Install dependencies:

```bash
npm install

4. Creat a (.env) file in the root directory:
.env file

OMDB_API_KEY=559452f7
PORT=3001

5. Start the server:
```bash

node server.js

API Endpoints
Search Movies

GET /api/search

Query Parameters:
```bash
/api/search?title=batman

Get Movie Details

GET /api/movies/:id

## Project Structure:
movie-finder-api/
├── controllers/
├── routes/
├── server.js
├── .env
├── .gitignore
└── package.json

## Resources Used:
OMDb API Documentation

Express.js Documentation

Axios Documentation

MDN Web Docs (HTTP Methods)

IBM REST API Overview