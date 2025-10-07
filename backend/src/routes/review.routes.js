const { Router } = require('express');
const { protect } = require('../middleware/auth');
const { addOrUpdateReview, deleteReview, listReviewsForBook } = require('../controllers/review.controller');

const router = Router();

router.get('/:bookId', listReviewsForBook);
router.post('/:bookId', protect, addOrUpdateReview);
router.delete('/:bookId', protect, deleteReview);

module.exports = router;
