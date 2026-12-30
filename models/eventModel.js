
const events = [
    {
        id: "ACT101",
        name: "Web Development Workshop",
        category: "Technical Workshop",
        department: "Computer Science",
        description: "A hands-on workshop on modern web development technologies.",
        date: "2027-01-15",
        time: "10:00 AM",
        venue: "Computer Lab 1",
        coordinator: "Dr. Rahul",
        capacity: 100,
        deadline: "2027-01-12",
        status: "Open"
    },
    {
        id: "ACT102",
        name: "Artificial Intelligence Seminar",
        category: "Seminar",
        department: "Artificial Intelligence",
        description: "A seminar discussing recent developments in Artificial Intelligence.",
        date: "2027-01-20",
        time: "11:00 AM",
        venue: "Main Auditorium",
        coordinator: "Dr. Priya",
        capacity: 150,
        deadline: "2027-01-17",
        status: "Open"
    },
    {
        id: "ACT103",
        name: "National Level Hackathon",
        category: "Hackathon",
        department: "Computer Science",
        description: "A coding competition where students solve real-world problems.",
        date: "2027-02-05",
        time: "09:00 AM",
        venue: "Innovation Centre",
        coordinator: "Prof. Arjun",
        capacity: 200,
        deadline: "2027-02-01",
        status: "Closed"
    },
    {
        id: "ACT104",
        name: "Guest Lecture on Cloud Computing",
        category: "Guest Lecture",
        department: "Information Technology",
        description: "An expert lecture on cloud computing and its applications.",
        date: "2027-02-10",
        time: "02:00 PM",
        venue: "Seminar Hall",
        coordinator: "Dr. Sneha",
        capacity: 120,
        deadline: "2027-02-07",
        status: "Open"
    },
    {
        id: "ACT105",
        name: "Python Certification Programme",
        category: "Certification Programme",
        department: "Artificial Intelligence",
        description: "A certification programme covering Python programming fundamentals.",
        date: "2027-02-15",
        time: "10:00 AM",
        venue: "Computer Lab 2",
        coordinator: "Prof. Kiran",
        capacity: 80,
        deadline: "2027-02-12",
        status: "Closed"
    },
    {
    id: "ACT106",
    name: "Machine Learning Workshop",
    category: "Technical Workshop",
    department: "Artificial Intelligence",
    description: "A practical workshop on machine learning concepts.",
    date: "2027-02-20",
    time: "10:00 AM",
    venue: "Computer Lab 3",
    coordinator: "Dr. Kumar",
    capacity: 100,
    deadline: "2027-02-17",
    status: "Closed"
}
];

function getAllEvents() {
    return events;
}

function getEventById(id) {
    return events.find(event => event.id === id);
}

function addEvent(event) {
    events.push(event);
}

function updateEvent(id, updatedData) {
    const event = getEventById(id);

    if (event) {
        Object.assign(event, updatedData);
        return event;
    }

    return null;
}

module.exports = {
    getAllEvents,
    getEventById,
    addEvent,
    updateEvent
};
