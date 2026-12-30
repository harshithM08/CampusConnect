const { test } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');

test('Week 4 pages and local assets respond correctly', async () => {
    const server = app.listen(0, '127.0.0.1');
    try {
        await new Promise((resolve, reject) => {
            server.once('listening', resolve);
            server.once('error', reject);
        });
        const base = `http://127.0.0.1:${server.address().port}`;
        const pages = {
            '/': 'Discover. Learn. Participate.',
            '/about': 'About CampusConnect',
            '/academics': 'Academics and Departments',
            '/research': 'Research and Innovation',
            '/campus-life': 'Campus Life',
            '/news': 'News and Announcements',
            '/events': 'ACT101',
            '/events/ACT101': 'Activity Information',
            '/calendar': 'Event Calendar',
            '/register': 'Register (preview only)',
            '/student-services': 'Student Services',
            '/contact': 'Academic Event Assistance'
        };
        for (const [url, expected] of Object.entries(pages)) {
            const response = await fetch(base + url);
            assert.equal(response.status, 200, url);
            const body = await response.text();
            assert.ok(body.includes(expected), url);
            assert.ok(body.includes('/vendor/bootstrap/css/bootstrap.min.css'), url);
        }
        for (const url of ['/css/style.css', '/images/campus.svg', '/images/academic-mark.svg', '/vendor/bootstrap/css/bootstrap.min.css', '/vendor/bootstrap/js/bootstrap.bundle.min.js']) {
            const response = await fetch(base + url);
            assert.equal(response.status, 200, url);
            await response.arrayBuffer();
        }
        assert.equal((await fetch(base + '/invalid-page')).status, 404);
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});
