import { Event } from "./event.schema.js";

export async function createEvent(req, res) {
    const { title, description, date, venue, price, totalSeats } = req.body ?? {};

    if(typeof title !== 'string' || title.trim() === '') {
        return res.status(400).json({ success: false, message: 'title is required' });
    }

    if(Number.isInteger(totalSeats) === false || totalSeats <= 0 ) {
        return res.status(400).json({ success: false, message: 'invalid seats value' });
    }

    const event = await Event.create({ title, description, date, venue, price, totalSeats, availableSeats: totalSeats });

    res.status(201).json({
        'success': true,
        'message': 'Event created successfully',
        'data': event
    });
};

export async function getEvents(req, res) {
    const events = await Event.find();

    res.status(200).json({
        "success": true,
        "message": "Events fetched successfully.",
        "data": events
    });
};

export async function getEvent(req, res) {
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
}

export async function updateEvent(req, res) {
    const id = req.params.id;
    const { totalSeats } = req.body ?? {};

    if (!Number.isInteger(totalSeats) || totalSeats <= 0) {
        return res.status(400).json({
            success: false,
            message: "totalSeats must be a positive integer"
        });
    }

    const event = await Event.findOne({ _id: id });

    if(!event) {
        return res.status(404).json({
            success: false,
            message: "Event not found"
        });
    }

    const difference = totalSeats - event.totalSeats;
    const newAvailable = event.availableSeats + difference;

    if(newAvailable < 0) {
        return res.status(409).json({
            success: false,
            message: `${event.totalSeats - event.availableSeats} seats are already booked`
        });
    }

    event.totalSeats = totalSeats;
    event.availableSeats = newAvailable;

    const newEvent = await event.save();

    res.status(200).json({
        success: true,
        message: "Event updated successfully",
        data: newEvent
    });
}

export async function deleteEvent(req, res) {
    const id = req.params.id;

    const event = await Event.findOne({ _id: id });

    if(!event) {
        return res.status(404).json({
            success: false,
            message: "Event not found"
        });
    }

    const bookings = event.totalSeats - event.availableSeats;

    if(bookings > 0) {
        return res.status(409).json({
            success: false,
            message: "Cannot delete an event that has bookings"
        });
    }

    await event.deleteOne({ _id: id });

    res.status(200).json({
        success: true,
        message: "Event deleted successfully"
    });
}
