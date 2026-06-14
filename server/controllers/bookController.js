const Book = require('../models/Book');

// 1. GET ALL BOOKS
const getBooks = async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. CREATE A NEW BOOK
const createBook = async (req, res) => {
  try {
    const newBook = await Book.create(req.body);
    res.status(201).json(newBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// 3. DELETE A BOOK
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedBook = await Book.findByIdAndDelete(id);
    
    if (!deletedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    
    res.status(200).json({ message: "Book deleted successfully!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 4. UPDATE AN EXISTING BOOK
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;
    
    // findByIdAndUpdate takes the ID, the incoming edit data, and returns the modified object
    const updatedBook = await Book.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
    
    if (!updatedBook) {
      return res.status(404).json({ message: "Book not found" });
    }
    
    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// SINGLE MASTER EXPORT BLOCK AT THE BOTTOM
module.exports = { 
  getBooks, 
  createBook, 
  deleteBook, 
  updateBook 
};