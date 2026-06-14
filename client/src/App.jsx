import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import BookList from './components/BookList';
import AddBook from './components/AddBook';
import BookDetails from './components/BookDetails';
import EditBook from './components/EditBook';
import CartView from './components/CartView'; // We will create this next!
import { CartProvider, CartContext } from './context/CartContext'; // Import Cart Context
import { useContext } from 'react';

// Separated Header component to easily consume the CartContext badge
function Header() {
  const { getCartCount } = useContext(CartContext);

  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight text-gray-900 hover:text-blue-600 transition-colors">
          <Link to="/" className="flex items-center gap-2">
            <span>📚</span> My Online Bookstore
          </Link>
        </h1>

        {/* Dynamic Cart Navigation Icon Badge */}
        <Link to="/cart" className="relative bg-gray-50 hover:bg-gray-100 text-gray-700 p-2.5 rounded-xl border border-gray-100 transition-all flex items-center gap-2 font-medium text-sm">
          <span>🛒</span> Shopping Cart
          {getCartCount() > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[11px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm animate-bounce">
              {getCartCount()}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-blue-500 selection:text-white antialiased">
          
          <Header />

          {/* Dynamic Page Container */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Routes>
              <Route path="/" element={<BookList />} />
              <Route path="/book/:id" element={<BookDetails />} />
              <Route path="/add" element={<AddBook />} />
              <Route path="/edit/:id" element={<EditBook />} />
              <Route path="/cart" element={<CartView />} />
            </Routes>
          </main>

        </div>
      </Router>
    </CartProvider>
  );
}

export default App;