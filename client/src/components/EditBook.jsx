import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '', author: '', description: '', price: '', category: '', stock: ''
  });

  useEffect(() => {
    axios.get(`https://online-bookstore-fkdq.onrender.com/api/books/${id}`)
      .then((response) => {
        setFormData(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to fetch book records.');
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`https://online-bookstore-fkdq.onrender.com/api/books/${id}`, formData)
      .then(() => navigate('/'))
      .catch((err) => {
        console.error(err);
        setError('Failed to update book changes.');
      });
  };

  if (loading) return <div className="p-8 text-gray-500 font-medium">Loading catalog files...</div>;

  return (
    <div className="max-w-xl mx-auto bg-white border border-gray-100 rounded-2xl p-6 shadow-md mt-6">
      <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-3 mb-5">✏️ Edit Book Details</h2>
      {error && <p className="text-sm font-medium text-red-600 bg-red-50 p-3 rounded-lg mb-4">{error}</p>}
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Book Title</label>
          <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Author</label>
          <input type="text" name="author" value={formData.author} onChange={handleChange} required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Short Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm h-20" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Price (₹)</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" className="w-full px-3 py-2 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Category</label>
            <input type="text" name="category" value={formData.category} onChange={handleChange} required className="w-full px-3 py-2 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Stock</label>
            <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="0" className="w-full px-3 py-2 rounded-lg border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm" />
          </div>
        </div>
        <div className="flex gap-3 pt-2">
          <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg text-sm transition-colors shadow-sm">Save Changes</button>
          <button type="button" onClick={() => navigate('/')} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 font-semibold py-2.5 rounded-lg text-sm transition-colors">Cancel</button>
        </div>
      </form>
    </div>
  );
}

export default EditBook;