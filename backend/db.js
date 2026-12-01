require('dotenv').config();
const mongoose = require('mongoose');

async function connectDatabase() {
    if (!process.env.MONGODB_URI) {
        console.warn('MONGODB_URI is not set; using an in-memory fallback for local development.');
        return false;
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');
        return true;
    } catch (error) {
        console.warn(`MongoDB unavailable: ${error.message}`);
        console.warn('Using an in-memory fallback for local development.');
        return false;
    }
}

module.exports = { mongoose, connectDatabase };