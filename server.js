/**
 * CivicPulse EMS - Backend Server
 */

import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

import authRoutes from './routes/auth.js';
import incidentsRoutes from './routes/incidents.js';
import goldenRouteRoutes from './routes/goldenRoute.js';
import initializeSocketServer from './sockets/index.js';

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
        credentials: true
    }
});

app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

app.get('/health', (req, res) => res.json({ status: 'OK', mongodb: mongoose.connection.readyState === 1 }));
app.get('/api', (req, res) => res.json({ name: 'CivicPulse EMS API', version: '1.0.0' }));

app.use('/api/auth', authRoutes);
app.use('/api/incidents', incidentsRoutes);
app.use('/api/goldenroute', goldenRouteRoutes);

app.use((req, res) => res.status(404).json({ error: 'Not found' }));

initializeSocketServer(io);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/CivicPulse')
    .then(() => {
        console.log('MongoDB connected');
        httpServer.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error('MongoDB error:', err));

export default app;
