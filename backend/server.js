require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDatabase } = require('./db');
const authRouter = require('./Routes/user');
const bookingRouter = require('./Routes/bookings');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', database: global.mongoConnected ? 'mongodb' : 'memory' });
});
app.use('/api/auth', authRouter);
app.use('/api/bookings', bookingRouter);

async function start() {
    global.mongoConnected = await connectDatabase();
    const port = Number(process.env.PORT) || 5000;
    app.listen(port, () => console.log(`Server is running on port ${port}`));
}

if (require.main === module) {
    start();
}

module.exports = app;