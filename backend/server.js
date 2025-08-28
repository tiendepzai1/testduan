import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());


const port = process.env.PORT || 5000;
app.listen(port, () => { console.log(`Server running on port ${port}`); });