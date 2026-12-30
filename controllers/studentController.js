
const eventModel = require('../models/eventModel');

exports.registration = (req, res) => {
    const event = eventModel.getEventById(req.params.id);

    if (!event) {
        return res.status(404).render('not-found', {
            title: 'Event Not Found'
        });
    }

    res.render('registration', {
        title: 'Student Registration',
        event: event
    });
};

exports.studentServices = (req, res) => {
    res.render('student-services', {
        title: 'Student Services'
    });
};
