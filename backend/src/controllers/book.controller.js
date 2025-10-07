const Book = require('../models/Book');
const Review = require('../models/Review');
const { asyncHandler } = require('../utils/asyncHandler');

// Create book
const createBook = asyncHandler(async (req, res) => {
	const { title, author, description, genre, year } = req.body;
	if (!title || !author || !description || !genre || !year) {
		return res.status(400).json({ message: 'All fields are required' });
	}
	const book = await Book.create({ title, author, description, genre, year, addedBy: req.user.id });
	return res.status(201).json(book);
});

// Get books with pagination (5 per page) + search/filter/sort
const listBooks = asyncHandler(async (req, res) => {
	const page = Math.max(parseInt(req.query.page || '1', 10), 1);
	const limit = 5;
	const skip = (page - 1) * limit;

	const { q, genre, sortBy, order } = req.query;
	const query = {};
	if (q) {
		query.$or = [
			{ title: { $regex: q, $options: 'i' } },
			{ author: { $regex: q, $options: 'i' } },
		];
	}
	if (genre) query.genre = genre;

	const sort = {};
	if (sortBy === 'year') sort.year = order === 'asc' ? 1 : -1;
	else if (sortBy === 'rating') sort.averageRating = order === 'asc' ? 1 : -1;
	else sort.createdAt = -1;

	const [items, total] = await Promise.all([
		Book.find(query).sort(sort).skip(skip).limit(limit),
		Book.countDocuments(query),
	]);
	return res.json({ items, total, page, pages: Math.ceil(total / limit) });
});

// Get single book with reviews and average rating
const getBookById = asyncHandler(async (req, res) => {
	const { id } = req.params;
	const book = await Book.findById(id);
	if (!book) return res.status(404).json({ message: 'Book not found' });
	const reviews = await Review.find({ bookId: id }).populate('userId', 'name');
	const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
	book.averageRating = Number(avg.toFixed(2));
	book.reviewsCount = reviews.length;
	return res.json({ book, reviews, averageRating: book.averageRating, reviewsCount: book.reviewsCount });
});

// Update book (owner only)
const updateBook = asyncHandler(async (req, res) => {
	const { id } = req.params;
	const book = await Book.findById(id);
	if (!book) return res.status(404).json({ message: 'Book not found' });
	if (String(book.addedBy) !== String(req.user.id)) {
		return res.status(403).json({ message: 'Forbidden' });
	}
	const fields = ['title', 'author', 'description', 'genre', 'year'];
	for (const f of fields) if (f in req.body) book[f] = req.body[f];
	await book.save();
	return res.json(book);
});

// Delete book (owner only)
const deleteBook = asyncHandler(async (req, res) => {
	const { id } = req.params;
	const book = await Book.findById(id);
	if (!book) return res.status(404).json({ message: 'Book not found' });
	if (String(book.addedBy) !== String(req.user.id)) {
		return res.status(403).json({ message: 'Forbidden' });
	}
	await Review.deleteMany({ bookId: id });
	await book.deleteOne();
	return res.json({ message: 'Book deleted' });
});

module.exports = { createBook, listBooks, getBookById, updateBook, deleteBook };
