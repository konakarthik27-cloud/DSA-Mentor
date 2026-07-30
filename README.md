# DSA Mentor 🚀

A personalized Codeforces coaching dashboard that analyzes a user's competitive programming profile and provides insights to improve their DSA journey.

## Features

- 🔐 User authentication
  - Register/Login
  - Password hashing using bcrypt
  - JWT-based authentication

- 👤 Codeforces Profile Analysis
  - Current rating
  - Maximum rating
  - Rank
  - Problems solved
  - Topic statistics

- 🎯 Goal Tracking
  - Set target rating
  - Set target solved problems
  - Set deadline
  - Track progress

- 📈 Progress Dashboard
  - Problem solving progress
  - Rating progress

- ⚠ Weak Topic Detection
  - Identifies topics needing improvement

- 🎯 Problem Recommendations
  - Suggests practice problems based on profile analysis


## Tech Stack

### Frontend
- React
- Vite
- Axios
- React Router

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcrypt

### Database
- PostgreSQL


## Project Structure
DSAProject
│
├── frontend
│ ├── src
│ └── package.json
│
├── server
│ ├── controllers
│ ├── routes
│ ├── services
│ ├── config
│ └── server.js
│
└── README.md
## Future Improvements

- Store Codeforces submissions and rating history in PostgreSQL
- Add rating graphs and performance analytics
- Improve recommendation algorithm
- Deploy frontend and backend