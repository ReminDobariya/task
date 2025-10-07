const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { asyncHandler } = require('../utils/asyncHandler');

function signToken(userId) {
	return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

const register = asyncHandler(async (req, res) => {
	const { name, email, password } = req.body;
	if (!name || !email || !password) {
		return res.status(400).json({ message: 'Name, email, and password are required' });
	}
	const exists = await User.findOne({ email });
	if (exists) {
		return res.status(409).json({ message: 'Email already in use' });
	}
	const user = await User.create({ name, email, password });
	const token = signToken(user._id);
	return res.status(201).json({
		user: { id: user._id, name: user.name, email: user.email },
		token,
	});
});

const login = asyncHandler(async (req, res) => {
	const { email, password } = req.body;
	if (!email || !password) {
		return res.status(400).json({ message: 'Email and password are required' });
	}
	const user = await User.findOne({ email });
	if (!user) return res.status(401).json({ message: 'Invalid credentials' });
	const ok = await user.comparePassword(password);
	if (!ok) return res.status(401).json({ message: 'Invalid credentials' });
	const token = signToken(user._id);
	return res.json({ user: { id: user._id, name: user.name, email: user.email }, token });
});

const me = asyncHandler(async (req, res) => {
	const user = await User.findById(req.user.id).select('name email');
	if (!user) return res.status(404).json({ message: 'User not found' });
	return res.json({ user: { id: user._id, name: user.name, email: user.email } });
});

module.exports = { register, login, me };
