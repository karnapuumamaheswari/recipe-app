import supabase from '../supabase.js';

export const createRecipe = async (req, res) => {
  const { title, description } = req.body;

  const { data, error } = await supabase
    .from('recipes')
    .insert([{
      title,
      description,
      owner_id: req.userId
    }])
    .select();

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({
    message: 'Recipe created successfully',
    recipe: data
  });
};

export const getMyRecipes = async (req, res) => {
  const { data, error } = await supabase
    .from('recipes')
    .select('*')
    .eq('owner_id', req.userId);

  if (error) {
    return res.status(400).json({ error: error.message });
  }

  res.json({ recipes: data });
};
