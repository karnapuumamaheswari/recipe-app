import express from 'express';

import { authenticate } from '../middleware/auth.js';

import { createRecipe,getMyRecipes } from '../controllers/receipeController.js';

const router = express.Router();
router.post('/create', authenticate, createRecipe);
router.get('/myrecipes', authenticate, getMyRecipes);

export default router;