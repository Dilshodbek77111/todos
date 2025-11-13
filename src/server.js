const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const mongoose = require('mongoose');
const cookie = require('cookie-parser');
const mainRouter = require('./routers/main.route');
const cors = require('cors');


const app = express();
app.use(cookie());
app.use(express.json());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}));
app.use('/api', mainRouter);


const bootstrap = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(`Server is running on http://127.0.0.1:${PORT}`));
    } catch (error) {
        console.log('DB desconnected');
    };
};

bootstrap();