const Book = require('../models/Book');
const Review = require('../models/Review');
const { asyncHandler } = require('../utils/asyncHandler');

async function recomputeBookAverages(bookId) {
	const agg = await Review.aggregate([
		{ $match: { bookId: new (require('mongoose')).Types.ObjectId(bookId) } },
		{ $group: { _id: '$bookId', avg: { $avg: '$rating' }, count: { $sum: 1 } } },
	]);
	const average = agg.length ? Number(agg[0].avg.toFixed(2)) : 0;
	const count = agg.length ? agg[0].count : 0;
	await Book.findByIdAndUpdate(bookId, { averageRating: average, reviewsCount: count });
}

const addOrUpdateReview = asyncHandler(async (req, res) => {
	const { bookId } = req.params;
	const { rating, reviewText } = req.body;
	if (!rating) return res.status(400).json({ message: 'Rating is required' });
	const review = await Review.findOneAndUpdate(
		{ bookId, userId: req.user.id },
		{ rating, reviewText: reviewText || '' },
		{ new: true, upsert: true, setDefaultsOnInsert: true }
	);
	await recomputeBookAverages(bookId);
	return res.status(201).json(review);
});

const deleteReview = asyncHandler(async (req, res) => {
	const { bookId } = req.params;
	const review = await Review.findOne({ bookId, userId: req.user.id });
	if (!review) return res.status(404).json({ message: 'Review not found' });
	await review.deleteOne();
	await recomputeBookAverages(bookId);
	return res.json({ message: 'Review deleted' });
});

const listReviewsForBook = asyncHandler(async (req, res) => {
	const { bookId } = req.params;
	const reviews = await Review.find({ bookId }).populate('userId', 'name');
	return res.json(reviews);
});

module.exports = { addOrUpdateReview, deleteReview, listReviewsForBook };
