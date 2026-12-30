import dns from 'node:dns';
dns.setServers(['8.8.8.8']);

import { app } from './app.js';
import { configDotenv } from 'dotenv';
import { connectDB } from './config/db.js';

configDotenv();

const PORT = process.env.PORT || 8000;

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port: ${PORT}`);
        });
    } catch (error) {
        console.error(`Failed to start server: ${error.message}`);
        process.exit(1);
    }
}

startServer();