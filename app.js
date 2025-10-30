import express from 'express';
import route from './routes/route.js';
import connectDB from './db/db.js';

const DATABASE_URL = process.env.DATABASE_URL || 'mongodb://localhost:27017/srm_db';    
const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

//ejs setup
app.set('view engine', 'ejs');
app.set('views', './views');

// Database Connection
connectDB(DATABASE_URL);
    
// Routes
app.use('/', route);

// Start Server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
