import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'https://recipe-generator-bx54.onrender.com/api';

function App() {
  const [ingredients, setIngredients] = useState('');
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setRecipe(null);
    setLoading(true);

    try {
      // Parse ingredients (comma-separated or line-separated)
      const ingredientList = ingredients
        .split(/[,\n]/)
        .map(ing => ing.trim())
        .filter(ing => ing.length > 0);

      if (ingredientList.length === 0) {
        setError('Please enter at least one ingredient');
        setLoading(false);
        return;
      }

      const response = await axios.post(`${API_URL}/generate`, {
        ingredients: ingredientList
      });

      setRecipe(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate recipe. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setIngredients('');
    setRecipe(null);
    setError(null);
  };

  return (
    <div className="App">
      <div className="food-decoration">
        <span className="food-icon">🥑</span>
        <span className="food-icon">🍅</span>
        <span className="food-icon">🥕</span>
        <span className="food-icon">🌶️</span>
        <span className="food-icon">🧄</span>
        <span className="food-icon">🥬</span>
        <span className="food-icon">🍄</span>
        <span className="food-icon">🌽</span>
        <span className="food-icon">🥒</span>
        <span className="food-icon">🍆</span>
      </div>
      <div className="container">
        <div className="header">
          <div className="header-icon">🍳</div>
          <h1>Recipe Generator</h1>
          <p>Enter your ingredients and get a complete recipe instantly!</p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="ingredients">Available Ingredients *</label>
              <textarea
                id="ingredients"
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="Enter ingredients separated by commas or new lines&#10;Example: chicken, tomatoes, onions, garlic"
                rows="5"
                required
              />
              <small>You can enter multiple ingredients separated by commas or press Enter for new lines</small>
            </div>

            {error && <div className="error">{error}</div>}

            <div className="buttons">
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Generating Recipe...
                  </>
                ) : (
                  '✨ Generate Recipe'
                )}
              </button>
              {recipe && (
                <button type="button" onClick={handleReset} className="btn-secondary">
                  🔄 Generate New Recipe
                </button>
              )}
            </div>
          </form>

          {recipe && (
            <div className="recipe">
              <div className="recipe-header">
                <div className="recipe-icon">
                  {recipe.category === 'Dessert' ? '🍰' : 
                   recipe.category === 'Pasta' ? '🍝' : 
                   recipe.category === 'Main Course' ? '🍲' : '🥗'}
                </div>
                <h2>{recipe.title}</h2>
                <p className="description">{recipe.description}</p>
              </div>

              <div className="recipe-info">
                <div className="info-card">
                  <div className="info-icon">⏱️</div>
                  <div>
                    <div className="info-label">Total Time</div>
                    <div className="info-value">{recipe.totalTime} min</div>
                    <div className="info-subtext">Prep: {recipe.prepTime} min | Cook: {recipe.cookTime} min</div>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon">👥</div>
                  <div>
                    <div className="info-label">Servings</div>
                    <div className="info-value">{recipe.servings}</div>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon">🎯</div>
                  <div>
                    <div className="info-label">Difficulty</div>
                    <div className="info-value">{recipe.difficulty}</div>
                  </div>
                </div>
              </div>

              <div className="recipe-section">
                <h3>📋 Ingredients</h3>
                <ul>
                  {recipe.ingredients.map((ing, idx) => (
                    <li key={idx}>{ing}</li>
                  ))}
                </ul>
              </div>

              <div className="recipe-section">
                <h3>📝 Instructions</h3>
                <ol>
                  {recipe.instructions.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
