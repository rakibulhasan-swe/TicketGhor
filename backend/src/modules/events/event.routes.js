import { Router } from "express";
import { Event } from "./event.schema.js";

export const eventRouter = Router();

eventRouter.get('/', async (req, res) => {
    const events = await Event.find();

    res.status(200).json({
        "success": true,
        "message": "Events fetched successfully.",
        "data": events
    });
});

eventRouter.post('/', async (req, res) => {
    const { tittle, description, date, venue, price, totalSeats } = req.body ?? {};

    if(typeof tittle !== 'string' || tittle.trim() === '') {
        return res.status(400).json({ success: false, message: 'tittle is required' });
    }

    if(Number.isInteger(totalSeats) === false || totalSeats <= 0 ) {
        return res.status(400).json({ success: false, message: 'invalid seats value' });
    }

    const event = await Event.create({ tittle, description, date, venue, price, totalSeats, availableSeats: totalSeats });

    res.status(201).json({
        'success': true,
        'message': 'Event created successfully',
        'data': event
    });
});

eventRouter.get('/:id', async (req, res) => {
    const id = req.params.id;

    const event = await Event.findOne({ _id: id });

    if(!event) {
        return res.status(404).json({
            success: false,
            message: "Event not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Event fetched successfully",
        data: event
    });
})