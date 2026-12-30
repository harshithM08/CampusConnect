
const express = require('express');
const path = require('path');
const pug = require('pug');

const app = express();
const PORT = 3000;

const isNetlify = __dirname.endsWith(
    path.join('netlify', 'functions')
);

const projectRoot = isNetlify
    ? path.resolve(__dirname, '../..')
    : __dirname;

app.engine('pug', pug.__express);
app.set('view engine', 'pug');
app.set('views', path.join(projectRoot, 'views'));

app.use(express.static(path.join(projectRoot, 'public')));

app.use('/vendor/bootstrap', express.static(
    path.join(projectRoot, 'node_modules', 'bootstrap', 'dist')
));

const universityRoutes = require('./routes/universityRoutes');
const academicRoutes = require('./routes/academicRoutes');
const studentRoutes = require('./routes/studentRoutes');

app.use('/', universityRoutes);
app.use('/', academicRoutes);
app.use('/', studentRoutes);

app.get('/activities', (req, res) => {
    res.redirect('/events');
});

app.get('/activities/ACT101', (req, res) => {
    res.redirect('/events/ACT101');
});

app.use((req, res) => {
    res.status(404).render('not-found', {
        title: 'Page Not Found'
    });
});

if (require.main === module) {
    const server = app.listen(PORT, () => {
        console.log('CampusConnect server started successfully.');
        console.log(`Server running at http://localhost:${PORT}`);
    });

    server.on('error', (error) => {
        console.error('Server error:', error.message);
    });
}

module.exports = app;
