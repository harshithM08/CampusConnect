
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Configure Pug template engine
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

app.use('/vendor/bootstrap', express.static(
    path.join(__dirname, 'node_modules', 'bootstrap', 'dist')
));

// Import route modules
const universityRoutes = require('./routes/universityRoutes');
const academicRoutes = require('./routes/academicRoutes');
const studentRoutes = require('./routes/studentRoutes');

// Connect application routes
app.use('/', universityRoutes);
app.use('/', academicRoutes);
app.use('/', studentRoutes);

// Preserve earlier URL aliases
app.get('/activities', (req, res) => res.redirect('/events'));
app.get('/activities/ACT101', (req, res) => res.redirect('/events/ACT101'));
app.get('/register/ACT101', (req, res) => res.redirect('/register'));

// Handle invalid URLs
app.use((req, res) => {
    res.status(404).render('not-found', {
        title: 'Page Not Found'
    });
});

// Start server
if (require.main === module) {
    const server = app.listen(PORT, '127.0.0.1', () => {
        console.log('CampusConnect server started successfully.');
        console.log('Server running at http://127.0.0.1:' + PORT);
    });

    server.on('error', (error) => {
        console.error('Unable to start server:', error.message);
        process.exitCode = 1;
    });
}

module.exports = app;
