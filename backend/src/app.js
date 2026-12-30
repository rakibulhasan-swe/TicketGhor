import express from 'express';
import { eventRouter } from './modules/events/event.routes.js';

export const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method, req.url);

    next();
});

app.use('/events', eventRouter);
