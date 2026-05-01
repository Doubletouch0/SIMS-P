const jwt = require('jsonwebtoken');
const express = require('express');
const { getUserByUsername } = require('../repositories/users');

const router = express.Router();

// Login route
router.post('/', (req, res) => {
    const { username, password } = req.body;
    getUserByUsername(username, (err, user) => {
        if (err) {
            return res.status(500).json({ message: 'Error occurred while fetching user' });
        }
        if (!user) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }
        if (password !== user.password) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        const token = jwt.sign({ id: user.id, username: user.username }, 'your_jwt_secret', { expiresIn: '1h' });

        res.json({ message: 'Login successful', user, token });
    });
});

module.exports = router;