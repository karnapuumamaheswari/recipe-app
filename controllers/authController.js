import supabase from '../supabase.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const JWT_SECRET = 'mini';


export const signup = async (req, res) => {
  const { name,email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const {error} = await supabase
    .from('userss')
    .insert([{ 
        name, 
        email, 
        password: 
        hashedPassword 
    }])
    if(error){
        return res.status(400).json({ error: error.message });
    }
    res.json({ message: 'User created successfully' });
}


export const login = async (req, res) => {
  const { email, password } = req.body;

  // 1️⃣ Validate input
  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required"
    });
  }

  // 2️⃣ Fetch user from Supabase
  const { data, error } = await supabase
    .from('userss')
    .select('*')
    .eq('email', email);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  if (!data || data.length === 0) {
    return res.status(400).json({
      error: "Invalid email or password"
    });
  }

  const user = data[0];

  // 3️⃣ Compare passwords
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(401).json({
      error: "Invalid email or password"
    });
  }

  // 4️⃣ Generate JWT
  const token = jwt.sign(
    { userId: user.id },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.json({
    message: "Login successful",
    token
  });
};


// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI0MTdjZDBlZi05MDgzLTQ0ZTctYjE0ZS1mNWE1ZTEyNDA0NTAiLCJpYXQiOjE3Njk4MzM0MTYsImV4cCI6MTc2OTgzNzAxNn0.MWhb9oRFVCzH6h_j2lvBd2bogc5l-A5llYgRRF2w5n8