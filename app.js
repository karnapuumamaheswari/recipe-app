import express from 'express';
import authRoutes from './auth/authRoutes.js';
import receipeRoutes from './auth/receipeRoutes.js';

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/receipes", receipeRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
