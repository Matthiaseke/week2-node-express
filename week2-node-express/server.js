require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to read JSON bodies
app.use(express.json());

// Custom Logger Middleware
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} request to ${req.url}`);
    next(); 
});

// ROOT ROUTE (GET /)
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Week 2 API</title>
        </head>
        <body>
            <h1>Welcome to My Week 2 API!</h1>
            <p>The static page requirement is working perfectly right here at the root route.</p>
        </body>
        </html>
    `);
});

// GET /test endpoint
app.get('/test', (req, res) => {
    res.send("My Week 2 API!");
});

// GET /user/:id endpoint
app.get('/user/:id', (req, res) => {
    res.send(`User ${req.params.id} profile`);
});

// POST /user endpoint
app.post('/user', (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({ 
            error: "Missing data", 
            message: "Both name and email are required fields." 
        });
    }

    res.send(`Hello, ${name}!`);
});

app.listen(PORT, () => {
    console.log(`Server running smoothly on port ${PORT}`);
});