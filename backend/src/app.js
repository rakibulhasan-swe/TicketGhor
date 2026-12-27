import express from 'express';

export const app = express();

app.use(express.json());

app.use((req, res, next) => {
    console.log(req.method, req.url);

    next();
});

const events = [{ id: 1, title: 'Dhaka Tech Fest', seats: 100 }];

app.get('/events', (req, res) => {
    res.status(200).json({
        "success": true,
        "message": "Events fetched successfully.",
        "data": events
    });
});