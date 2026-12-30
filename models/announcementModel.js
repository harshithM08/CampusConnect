
const announcements = [
    {
        id: 1,
        title: "MERN Stack Workshop - Registration Open",
        date: "2027-02-06"
    },
    {
        id: 2,
        title: "AI Innovation Challenge",
        date: "2027-02-05"
    },
    {
        id: 3,
        title: "Research Methodology Seminar",
        date: "2027-02-03"
    }
];

function getAllAnnouncements() {
    return announcements;
}

function addAnnouncement(announcement) {
    announcements.push(announcement);
}

module.exports = {
    getAllAnnouncements,
    addAnnouncement
};
