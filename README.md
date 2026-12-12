# Recipe Generator - MERN Stack

A simple and user-friendly recipe generator built with MongoDB, Express, React, and Node.js. Just enter your ingredients and get a complete recipe with cooking time, servings, and step-by-step instructions!

## Features

- ✅ Simple ingredient input (comma-separated or line-separated)
- ✅ Automatic recipe generation
- ✅ Complete recipe with:
  - Total time (prep + cook)
  - Number of servings
  - Step-by-step instructions
  - Difficulty level
- ✅ No external API required
- ✅ Works with or without MongoDB

## Tech Stack

- **MongoDB** - Database (optional)
- **Express.js** - Backend framework
- **React** - Frontend framework
- **Node.js** - Runtime environment

## Installation

### 1. Backend Setup

```bash
cd backend
npm install
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

### 3. MongoDB (Optional)

The app works without MongoDB, but if you want to save recipes:

- Install MongoDB locally, or
- Use MongoDB Atlas (cloud)

Update `backend/.env` with your MongoDB connection string.

## How to Run

### Start Backend

```bash
cd backend
npm start
```

Server runs on `http://localhost:5000`

### Start Frontend

```bash
cd frontend
npm start
```

App opens at `http://localhost:3000`

## Usage

1. Enter your ingredients in the text area (separated by commas or new lines)
   - Example: `chicken, tomatoes, onions, garlic`
2. Click "Generate Recipe"
3. Get your complete recipe with:
   - Recipe title
   - Total cooking time
   - Number of servings
   - Complete ingredient list
   - Step-by-step instructions

## Example

**Input:**
```
chicken, tomatoes, onions, garlic, salt, pepper
```

**Output:**
- Recipe: Chicken Delight
- Time: 45 minutes (15 min prep + 30 min cook)
- Servings: 4
- Complete step-by-step instructions

## Project Structure

```
recipe-generator/
├── backend/
│   ├── server.js          # Express server with recipe generation
│   ├── package.json
│   └── .env               # Environment variables
│
└── frontend/
    ├── src/
    │   ├── App.js         # Main React component
    │   ├── App.css        # Styles
    │   └── index.js      # Entry point
    └── package.json
```

## API Endpoints

- `POST /api/generate` - Generate recipe from ingredients
  - Body: `{ ingredients: ["chicken", "tomatoes", "onions"] }`
- `GET /api/recipes` - Get all saved recipes (if MongoDB is connected)

## Notes

- The app works perfectly without MongoDB
- Recipes are generated algorithmically based on ingredients
- No external APIs or API keys required
- Simple, clean, and user-friendly interface
