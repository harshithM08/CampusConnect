
const eventModel = require('../models/eventModel');
const announcementModel = require('../models/announcementModel');

exports.home = (req, res) => {
    const events = eventModel.getAllEvents();
    const announcements = announcementModel.getAllAnnouncements();

    res.render('home', {
        title: 'Home',
        events: events,
        announcements: announcements
    });
};

exports.about = (req, res) => {
    res.render('about', { title: 'About Us' });
};

exports.academics = (req, res) => {
    res.render('academics', { title: 'Academics' });
};

exports.research = (req, res) => {
    res.render('research', { title: 'Research' });
};

exports.campusLife = (req, res) => {
    res.render('campus-life', { title: 'Campus Life' });
};

exports.news = (req, res) => {
    res.render('news', { title: 'News and Announcements' });
};

exports.contact = (req, res) => {
    res.render('contact', { title: 'Contact Us' });
};
