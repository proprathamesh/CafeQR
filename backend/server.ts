import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';

import connectDB from './config/db';

import adminRoutes from './routes/admin.routes';
import ownerRoutes from './routes/owner.routes';
import userRoutes from './routes/user.routes';
import cafeRoutes from './routes/cafe.routes';
import tableRoutes from './routes/table.routes';
import menuRoutes from './routes/menu.routes';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use('/admin', adminRoutes);

app.use('/register', ownerRoutes);
app.use('/auth', userRoutes);

app.use('/cafe', cafeRoutes);
app.use('/tables', tableRoutes);

app.use('/menu', menuRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});


// admin: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4OGY1ZTRlM2Q3ZWY3Y2M4ZDkxOTljMyIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc1NDIyNjI1NCwiZXhwIjoxNzU0MzEyNjU0fQ.dpj3haPs2Y4KJwdwLF3RSkeBc7EqzYhsSGsQQdhN3uA
// owner: 