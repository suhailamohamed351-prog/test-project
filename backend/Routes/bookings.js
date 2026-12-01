const express = require('express');
const jwt = require('jsonwebtoken');
const Booking = require('../models/bookingmodel');

const router = express.Router();
const memoryBookings = [];

function authenticate(req, res, next) {
    const header = req.headers.authorization;
    if (!header?.startsWith('Bearer ')) return res.status(401).json({ message: 'Authentication required.' });
    try {
        req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET || 'local-development-secret');
        next();
    } catch {
        res.status(401).json({ message: 'Your session has expired.' });
    }
}

function requireAdmin(req, res, next) {
    if (req.user.role !== 'admin') return res.status(403).json({ message: 'Admin access required.' });
    next();
}

router.post('/', async (req, res) => {
    try {
        const { name, email, phone, serviceId, service, date, time, price, notes } = req.body;
        if (!name || !email || !phone || !serviceId || !service || !date || !time) {
            return res.status(400).json({ message: 'Complete all required booking fields.' });
        }
        const payload = { name: name.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), serviceId, service, date, time, price: Number(price), notes: notes || '', status: 'pending' };
        const booking = global.mongoConnected
            ? await Booking.create(payload)
            : { id: `booking-${Date.now()}`, ...payload, createdAt: new Date().toISOString() };
        if (!global.mongoConnected) memoryBookings.unshift(booking);
        return res.status(201).json({ booking });
    } catch (error) {
        return res.status(500).json({ message: 'Could not create booking.', error: error.message });
    }
});

router.get('/mine', authenticate, async (req, res) => {
    try {
        const bookings = global.mongoConnected
            ? await Booking.find({ email: req.user.email }).sort({ createdAt: -1 })
            : memoryBookings.filter((booking) => booking.email === req.user.email);
        res.json({ bookings });
    } catch (error) {
        res.status(500).json({ message: 'Could not load bookings.', error: error.message });
    }
});

router.get('/', authenticate, requireAdmin, async (_req, res) => {
    try {
        const bookings = global.mongoConnected
            ? await Booking.find().sort({ createdAt: -1 })
            : [...memoryBookings];
        res.json({ bookings });
    } catch (error) {
        res.status(500).json({ message: 'Could not load bookings.', error: error.message });
    }
});

router.patch('/:id/status', authenticate, requireAdmin, async (req, res) => {
    const { status } = req.body;
    if (!['pending', 'confirmed', 'cancelled'].includes(status)) {
        return res.status(400).json({ message: 'Invalid booking status.' });
    }
    try {
        const booking = global.mongoConnected
            ? await Booking.findByIdAndUpdate(req.params.id, { status }, { new: true })
            : memoryBookings.find((item) => item.id === req.params.id);
        if (!booking) return res.status(404).json({ message: 'Booking not found.' });
        if (!global.mongoConnected) booking.status = status;
        res.json({ booking });
    } catch (error) {
        res.status(500).json({ message: 'Could not update booking.', error: error.message });
    }
});

router.delete('/:id', authenticate, requireAdmin, async (req, res) => {
    try {
        const removed = global.mongoConnected
            ? await Booking.findByIdAndDelete(req.params.id)
            : memoryBookings.find((item) => item.id === req.params.id);
        if (!removed) return res.status(404).json({ message: 'Booking not found.' });
        if (!global.mongoConnected) memoryBookings.splice(memoryBookings.indexOf(removed), 1);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Could not delete booking.', error: error.message });
    }
});

module.exports = router;
