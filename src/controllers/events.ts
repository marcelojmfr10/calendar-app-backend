import type { Request, Response } from "express";
import Event from "../models/Event";

export const getEvents = async (req: Request, res: Response) => {
  try {
    const events = await Event.find().populate("user", "name");

    res.status(200).json({
      ok: true,
      eventos: events,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Por favor hable con el administrador",
    });
  }
};

export const createEvent = async (req: Request, res: Response) => {
  const event = new Event(req.body);
  try {
    event.set("user", req.uid);

    const savedEvent = await event.save();

    res.status(201).json({
      ok: true,
      evento: savedEvent,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      ok: false,
      msg: "Por favor hable con el administrador",
    });
  }
};

export const updateEvent = async (req: Request, res: Response) => {
  const eventId = req.params.id;
  const uid = req.uid;

  try {
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        ok: false,
        msg: "Evento no existe por ese id",
      });
    }

    if (event.user.toString() !== uid) {
      return res.status(401).json({
        ok: false,
        msg: "No tiene privilegio de editar este evento",
      });
    }

    const newEvent = {
      ...req.body,
      user: uid,
    };

    // new: true so that it returns the updated document
    const updatedEvent = await Event.findByIdAndUpdate(
      eventId,
      newEvent,
      { new: true },
    );

    res.status(200).json({
      ok: true,
      evento: updatedEvent,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Por favor hable con el administrador",
    });
  }
};

export const deleteEvent = async (req: Request, res: Response) => {
  const eventId = req.params.id;
  const uid = req.uid;

  try {
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({
        ok: false,
        msg: "Evento no existe por ese id",
      });
    }

    if (event.user.toString() !== uid) {
      return res.status(401).json({
        ok: false,
        msg: "No tiene privilegio de eliminar este evento",
      });
    }

    await Event.findByIdAndDelete(eventId);

    res.status(200).json({
      ok: true,
    });
  } catch (error) {
    res.status(500).json({
      ok: false,
      msg: "Por favor hable con el administrador",
    });
  }
};
