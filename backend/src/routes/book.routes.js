const { Router } = require('express');
const { protect } = require('../middleware/auth');
const { createBook, listBooks, getBookById, updateBook, deleteBook } = require('../controllers/book.controller');

const router = Router();

router.get('/', listBooks);
router.get('/:id', getBookById);
router.post('/', protect, createBook);
router.put('/:id', protect, updateBook);
router.delete('/:id', protect, deleteBook);

module.exports = router;
