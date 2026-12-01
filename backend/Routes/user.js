const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/usermodel');

const router = express.Router();
const memoryUsers = [];

function tokenFor(user) {
    return jwt.sign(
        { id: String(user._id || user.id), role: user.role, name: user.name, email: user.email },
        process.env.JWT_SECRET || 'local-development-secret',
        { expiresIn: '7d' }
    );
}

function safeUser(user) {
    return { id: String(user._id || user.id), name: user.name, email: user.email, role: user.role };
}

router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password || password.length < 6) {
            return res.status(400).json({ message: 'Name and a 6-character password are required.' });
        }

        const normalizedEmail = String(email).trim().toLowerCase();
        const existing = global.mongoConnected
            ? await User.findOne({ email: normalizedEmail })
            : memoryUsers.find((item) => item.email === normalizedEmail);
        if (existing) return res.status(409).json({ message: 'An account with this email already exists.' });

        const passwordHash = await bcrypt.hash(password, 10);
        let user;
        if (global.mongoConnected) {
            user = await User.create({ name: name.trim(), email: normalizedEmail, password: passwordHash });
        } else {
            user = { id: `user-${Date.now()}`, name: name.trim(), email: normalizedEmail, password: passwordHash, role: 'customer' };
            memoryUsers.push(user);
        }
        const token = tokenFor(user);
        return res.status(201).json({ token, user: safeUser(user) });
    } catch (error) {
        return res.status(500).json({ message: 'Could not create account.', error: error.message });
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
        const normalizedEmail = String(email).trim().toLowerCase();
        const user = global.mongoConnected
            ? await User.findOne({ email: normalizedEmail })
            : memoryUsers.find((item) => item.email === normalizedEmail);
        if (!user) return res.status(401).json({ message: 'Invalid email or password.' });
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ message: 'Invalid email or password.' });
        return res.json({ token: tokenFor(user), user: safeUser(user) });
    } catch (error) {
        return res.status(500).json({ message: 'Could not sign in.', error: error.message });
    }
});

router.post('/demo-admin', async (_req, res) => {
    const user = {
        id: 'demo-admin',
        name: 'Luxe Administrator',
        email: 'admin@luxesalon.com',
        role: 'admin',
    };
    return res.json({ token: tokenFor(user), user });
});

module.exports = router;