const express = require('express');
const router = express.Router();
const { getBooks, createBook, deleteBook, updateBook } = require('../controllers/bookController');

router.get('/', getBooks);
router.post('/', createBook);
router.delete('/:id', deleteBook);

// ADD THIS NOW: Route to handle updating a specific book entry
router.put('/:id', updateBook);

module.exports = router;