import { Router } from "express";

export const eventRouter = Router();

let nextId = 1;

const events = [{ id: nextId++, title: 'Dhaka Tech Fest', seats: 100 }];

eventRouter.get('/', (req, res) => {
    res.status(200).json({
        "success": true,
        "message": "Events fetched successfully.",
        "data": events
    });
});

eventRouter.post('/', (req, res) => {
    const { tittle, seats } = req.body ?? {};

    if(typeof tittle !== 'string' || tittle.trim() === '') {
        return res.status(400).json({ success: false, message: 'tittle is required' });
    }

    if(Number.isInteger(seats) === false || seats <= 0 ) {
        return res.status(400).json({ success: false, message: 'invalid seats value' });
    }

    const event = { id: nextId++, tittle: tittle.trim(), seats };

    events.push(event);

    res.status(201).json({
        'success': true,
        'message': 'event created successfully',
        'data': event
    });
});

eventRouter.get('/:id', (req, res) => {
    const id = Number(req.params.id);

    const event = events.find(e => e.id === id);

    if(!event) {
        return res.status(404).json({
            success: false,
            message: "Events not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Event fetched successfully",
        data: event
    });
})