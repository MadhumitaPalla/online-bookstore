import { useState, useEffect, useContext } from 'react'; // Added useContext
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext'; // Imported CartContext

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext); // Destructured the cart trigger function

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    axios.get('https://online-bookstore-fkdq.onrender.com/api/books')
      .then((response) => {
        setBooks(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to fetch books from server.');
        setLoading(false);
      });
  };

  const handleDelete = (e, bookId) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to delete this book?")) {
      axios.delete(`https://online-bookstore-fkdq.onrender.com/api/books/${bookId}`)
        .then(() => {
          setBooks(books.filter(book => book._id !== bookId));
        })
        .catch((err) => {
          console.error(err);
          alert("Error trying to delete this book entry.");
        });
    }
  };

  const handleEditClick = (e, bookId) => {
    e.preventDefault();
    navigate(`/edit/${bookId}`);
  };

  const filteredBooks = books.filter((book) => {
    const matchesTitle = book.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAuthor = book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = book.category && book.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTitle || matchesAuthor || matchesCategory;
  });

  if (loading) return <div className="p-8 text-gray-600 text-lg font-medium animate-pulse">Loading bookstore...</div>;
  if (error) return <div className="p-8 text-red-600 bg-red-50 rounded-lg border border-red-200 my-4 font-medium">{error}</div>;

  return (
    <div className="space-y-6 mt-6">
      
      {/* Controls Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Available Titles</h2>
          <p className="text-xs text-gray-500 mt-0.5">Manage and browse your library inventory</p>
        </div>
        
        {/* Search Input Bar */}
        <input 
          type="text" 
          placeholder="🔍 Search by title, author, or category..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full sm:max-w-md px-4 py-2 rounded-lg border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm"
        />

        <Link to="/add" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-semibold text-sm shadow-md shadow-blue-200 transition-all text-center">
          + Add New Book
        </Link>
      </div>
      
      {/* Dynamic Grid Layout */}
      {filteredBooks.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-200">
          <p className="text-gray-500 font-medium">No titles match your search criteria or inventory is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <Link to={`/book/${book._id}`} key={book._id} className="group relative block bg-white border border-gray-100 rounded-xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
              
              {/* Action Floating Buttons */}
              <div className="absolute top-4 right-4 flex gap-2 opacity-80 group-hover:opacity-100 transition-all">
                <button 
                  onClick={(e) => handleEditClick(e, book._id)} 
                  className="bg-gray-50 hover:bg-amber-50 text-gray-500 hover:text-amber-600 p-1.5 rounded-md border border-gray-100 transition-colors cursor-pointer" 
                  title="Edit Book"
                >
                  ✏️
                </button>
                <button 
                  onClick={(e) => handleDelete(e, book._id)} 
                  className="bg-gray-50 hover:bg-red-50 text-gray-500 hover:text-red-600 p-1.5 rounded-md border border-gray-100 transition-colors cursor-pointer" 
                  title="Delete Book"
                >
                  🗑️
                </button>
              </div>

              {/* Card Meta Content */}
              <div className="pr-16">
                <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-blue-600 transition-colors text-base">
                  {book.title}
                </h3>
                <p className="text-xs text-gray-500 italic mt-0.5">by {book.author}</p>
              </div>
              
              {book.category && (
                <span className="inline-block mt-3 text-[10px] font-bold bg-blue-50 text-blue-600 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {book.category}
                </span>
              )}
              
              {/* Bottom Details Layout Block with integrated Add To Cart logic */}
              <div className="flex flex-col gap-3 mt-5 pt-3 border-t border-gray-50">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-extrabold text-green-600">₹{book.price}</span>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded ${book.stock > 0 ? 'bg-gray-100 text-gray-700' : 'bg-red-50 text-red-600'}`}>
                    {book.stock > 0 ? `Stock: ${book.stock}` : 'Out of Stock'}
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.preventDefault(); // Stop click context from expanding to the parent card detail Link
                    addToCart(book);
                  }}
                  disabled={book.stock <= 0}
                  className="w-full bg-gray-900 hover:bg-blue-600 disabled:bg-gray-200 text-white disabled:text-gray-400 py-2 rounded-lg font-semibold text-xs tracking-wide transition-all uppercase shadow-sm cursor-pointer disabled:cursor-not-allowed text-center"
                >
                  {book.stock > 0 ? '🛒 Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default BookList;