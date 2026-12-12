const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection (optional - app works without it)
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/recipe-generator';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch((err) => console.log('⚠️ MongoDB not connected (app will still work):', err.message));

// Recipe Schema
const recipeSchema = new mongoose.Schema({
  title: String,
  description: String,
  ingredients: [String],
  instructions: [String],
  prepTime: Number,
  cookTime: Number,
  totalTime: Number,
  servings: Number,
  difficulty: String,
  category: String,
  createdAt: { type: Date, default: Date.now }
});

const Recipe = mongoose.model('Recipe', recipeSchema);

// Recipe Generation Logic
function generateRecipe(ingredients) {
  const ingredientList = ingredients.map(ing => ing.trim().toLowerCase());
  const count = ingredientList.length;
  
  // Calculate time
  const prepTime = Math.max(10, count * 3);
  const cookTime = Math.max(15, count * 4);
  const totalTime = prepTime + cookTime;
  
  // Calculate servings
  const servings = count <= 2 ? 2 : count <= 4 ? 4 : 6;
  
  // Determine recipe type and title
  let recipeType = 'Main Course';
  let title = '';
  
  if (ingredientList.some(ing => ing.includes('chicken'))) {
    title = 'Chicken Delight';
  } else if (ingredientList.some(ing => ing.includes('beef') || ing.includes('meat'))) {
    title = 'Beef Special';
  } else if (ingredientList.some(ing => ing.includes('fish') || ing.includes('salmon'))) {
    title = 'Fish Dish';
  } else if (ingredientList.some(ing => ing.includes('pasta') || ing.includes('noodle'))) {
    title = 'Pasta Creation';
    recipeType = 'Pasta';
  } else if (ingredientList.some(ing => ing.includes('milk') || ing.includes('chocolate') || ing.includes('sugar'))) {
    title = 'Sweet Treat';
    recipeType = 'Dessert';
  } else {
    const mainIngredient = ingredients[0].charAt(0).toUpperCase() + ingredients[0].slice(1);
    title = `${mainIngredient} Recipe`;
  }
  
  // Generate step-by-step instructions
  const instructions = [
    `Wash and prepare all ingredients: ${ingredients.join(', ')}`,
    `Cut and prepare the main ingredients into appropriate sizes`,
    `Heat a pan or pot over medium heat with a little oil or butter`,
    `Add the main ingredients and cook for ${Math.floor(cookTime * 0.4)} minutes, stirring occasionally`,
    `Add remaining ingredients and stir well to combine`,
    `Season with salt, pepper, and your favorite spices`,
    `Continue cooking for ${Math.floor(cookTime * 0.6)} minutes until everything is well combined and cooked through`,
    `Taste and adjust seasoning if needed`,
    `Serve hot and enjoy your delicious meal!`
  ];
  
  // Determine difficulty
  let difficulty = 'Easy';
  if (count > 5) difficulty = 'Medium';
  if (count > 7) difficulty = 'Hard';
  
  return {
    title,
    description: `A delicious recipe made with ${ingredients.join(', ')}. Perfect for ${servings} servings!`,
    ingredients: ingredients,
    instructions,
    prepTime,
    cookTime,
    totalTime,
    servings,
    difficulty,
    category: recipeType
  };
}

// Routes
app.post('/api/generate', async (req, res) => {
  try {
    const { ingredients } = req.body;
    
    if (!ingredients || !Array.isArray(ingredients) || ingredients.length === 0) {
      return res.status(400).json({ message: 'Please provide at least one ingredient' });
    }

    // Generate recipe
    const recipe = generateRecipe(ingredients);
    
    // Optionally save to database
    try {
      const savedRecipe = new Recipe(recipe);
      await savedRecipe.save();
    } catch (dbError) {
      // Continue even if save fails
      console.log('Could not save to database:', dbError.message);
    }
    
    res.json(recipe);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all saved recipes
app.get('/api/recipes', async (req, res) => {
  try {
    const recipes = await Recipe.find().sort({ createdAt: -1 }).catch(() => []);
    res.json(recipes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Recipe Generator API is running!' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
