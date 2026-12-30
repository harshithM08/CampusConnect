
const eventModel = require('../models/eventModel');

exports.events = (req, res) => {
    const events = eventModel.getAllEvents();

    res.render('events', {
        title: 'Academic Events',
        events: events
    });
};

exports.eventDetails = (req, res) => {
    const event = eventModel.getEventById(req.params.id);

    if (!event) {
        return res.status(404).render('not-found', {
            title: 'Event Not Found'
        });
    }

    res.render('event-details', {
        title: 'Event Details',
        event: event
    });
};

exports.calendar = (req, res) => {
    res.render('calendar', {
        title: 'Academic Calendar'
    });
};
