const Event = require("../models/Event");
const Notification = require("../models/Notification");
const Student = require("../models/student/student");

const {
  sendRegistrationConfirmation,
  sendEventNotificationEmail,
} = require("../services/emailservice");


const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      date,
      location,
      club,
      registrationFields, 
    } = req.body;

    const event = await Event.create({
      title,
      description,
      date,
      location,
      club,
      registrationFields,
      createdBy: req.user._id,
    });

 
    const students = await Student.find({ isVerified: true });
    for (const s of students) {
      await sendEventNotificationEmail(s.email, s.name, event);
    }

    res.status(201).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to create event" });
  }
};


const getEvents = async (req, res) => {
  try {
    const events = await Event.find().populate("club");
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch events" });
  }
};

const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    res.json(event);
  } catch (error) {
    res.status(404).json({ error: "Event not found" });
  }
};

const updateEvent = async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: "Failed to update event" });
  }
};


const deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete event" });
  }
};

const registerForEvent = async (req, res) => {
  try {
    const { eventId } = req.body;
    const student = req.user;

    const event = await Event.findById(eventId);
    if (!event) return res.json({ error: "Event not found" });

    if (event.registeredStudents.includes(student._id)) {
      return res.json({ error: "Already registered" });
    }

    event.registeredStudents.push(student._id);
    await event.save();

 
    await Notification.create({
      user: student._id,
      title: "Event Registration Successful",
      message: `You have registered for ${event.title}`,
    });


    await sendRegistrationConfirmation(student, event);

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Event registration failed" });
  }
};


const getRegisteredStudents = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId)
      .populate("registeredStudents", "name email rollNo");
    res.json(event.registeredStudents);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch registrations" });
  }
};

module.exports = {
  createEvent,
  getEvents,
  getEvent,
  updateEvent,
  deleteEvent,
  registerForEvent,
  getRegisteredStudents,
};
