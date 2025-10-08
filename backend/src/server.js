const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
require('dotenv').config();
const { connectDB } = require('./config/db');

const app = express();

// Configure CORS to support one or multiple allowed origins via env
const rawAllowedOrigins = process.env.CORS_ORIGINS || process.env.CORS_ORIGIN || 'http://localhost:5173';
const allowedOrigins = rawAllowedOrigins
	.split(',')
	.map((o) => o.trim())
	.filter(Boolean);

const corsOptions = {
	origin: function(origin, callback) {
		// Allow requests with no origin (like mobile apps, curl, or same-origin)
		if (!origin) {
			return callback(null, true);
		}
		if (allowedOrigins.includes(origin)) {
			return callback(null, true);
		}
		return callback(new Error('CORS not allowed for origin: ' + origin));
	},
	credentials: true,
	methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
	allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
// Explicitly handle preflight for all routes (Express 5 compatible)
app.options(/.*/, cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
if (process.env.NODE_ENV !== 'test') {
	app.use(morgan('dev'));
}

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/books', require('./routes/book.routes'));
app.use('/api/reviews', require('./routes/review.routes'));
app.use('/api/users', require('./routes/user.routes'));

app.get('/', (req, res) => {
	res.json({ status: 'ok' });
});

app.use((req, res, next) => {
	res.status(404).json({ message: 'Not found' });
});

app.use((err, req, res, next) => {
	const status = err.status || 500;
	const message = err.message || 'Server error';
	res.status(status).json({ message });
});

const PORT = process.env.PORT || 5000;

(async () => {
	try {
		await connectDB(process.env.MONGODB_URI);
		app.listen(PORT, function() {
			console.log('Server listening on port ' + PORT);
		});
	} catch (e) {
		console.error('Failed to start server:', e.message);
		process.exit(1);
	}
})();
