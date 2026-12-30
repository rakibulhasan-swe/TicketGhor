import express from 'express';
import { eventRouter } from './modules/events/event.routes.js';

export const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method, req.url);

    next();
});

app.use('/events', eventRouter);


app.use((err, req, res, next) => {
    let status = err.status || 500;
    let message = err.message;

    if(err.name === 'ValidationError') status = 400;

    if(err.name === 'CastError') {
        status = 400;
        message = `Invalid value for ${err.path}`;
    }

    if(status >= 500) message = 'Something went wrong';

    res.status(status).json({
        success: false,
        message
    });
});