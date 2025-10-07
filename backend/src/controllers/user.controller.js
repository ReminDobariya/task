const Book = require('../models/Book');
const Review = require('../models/Review');
const User = require('../models/User');
const { asyncHandler } = require('../utils/asyncHandler');

const myProfile = asyncHandler(async (req, res) => {
	const userId = req.user.id;
	const [books, reviews] = await Promise.all([
		Book.find({ addedBy: userId }).sort({ createdAt: -1 }),
		Review.find({ userId }).populate('bookId', 'title'),
	]);
	return res.json({ books, reviews });
});

const updateProfile = asyncHandler(async (req, res) => {
	const userId = req.user.id;
	const { name } = req.body;
	if (!name) return res.status(400).json({ message: 'Name is required' });
	const user = await User.findByIdAndUpdate(userId, { name }, { new: true }).select('name email');
	return res.json({ user: { id: user._id, name: user.name, email: user.email } });
});

module.exports = { myProfile, updateProfile };
