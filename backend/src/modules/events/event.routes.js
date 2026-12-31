import { Router } from "express";
import { createEvent, getEvents, getEvent, updateEvent, deleteEvent } from "./event.controller.js";

export const eventRouter = Router();

eventRouter.get('/', getEvents);

eventRouter.post('/', createEvent);

eventRouter.get('/:id', getEvent);

eventRouter.patch('/:id', updateEvent);

eventRouter.delete('/:id', deleteEvent);