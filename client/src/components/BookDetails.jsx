import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function BookDetails() {
  const { id } = useParams(); // Grabs the dynamic ID from the URL bar
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch only this specific book by appending the ID to our endpoint
    axios.get(`https://online-bookstore-fkdq.onrender.com/api/books/${id}`)
      .then((response) => {
        setBook(response.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Could not find detailed records for this book title.');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>Loading layout details...</div>;
  if (error) return <div style={{ padding: '20px', color: 'red', fontFamily: 'sans-serif' }}>{error}</div>;
  if (!book) return <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>No book found.</div>;

  return (
    <div style={{ maxWidth: '700px', margin: '30px auto', padding: '30px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 10px rgba(0,0,0,0.08)', fontFamily: 'sans-serif' }}>
      <button onClick={() => navigate('/')} style={{ backgroundColor: '#f5f5f5', border: '1px solid #ccc', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer', marginBottom: '20px', fontWeight: 'bold' }}>
        ← Back to Gallery
      </button>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <span style={{ alignSelf: 'flex-start', fontSize: '0.85rem', backgroundColor: '#e3f2fd', color: '#0d47a1', padding: '5px 10px', borderRadius: '20px', fontWeight: 'bold', textTransform: 'uppercase' }}>
          {book.category}
        </span>
        
        <h1 style={{ margin: 0, color: '#111', fontSize: '2.2rem' }}>{book.title}</h1>
        <p style={{ margin: 0, fontSize: '1.2rem', fontStyle: 'italic', color: '#555' }}>Written by {book.author}</p>
        
        <div style={{ margin: '15px 0', padding: '15px', backgroundColor: '#fafafa', borderRadius: '6px', borderLeft: '4px solid #007bff' }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '1rem', color: '#333' }}>Book Synopsis</h3>
          <p style={{ margin: 0, color: '#444', lineHeight: '1.6', fontSize: '1.05rem' }}>{book.description}</p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', borderTop: '1px solid #eee', paddingTop: '20px' }}>
          <div>
            <span style={{ fontSize: '0.9rem', color: '#666', display: 'block' }}>Retail Price</span>
            <span style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#2e7d32' }}>₹{book.price}</span>
          </div>
          <div style={{ textAlign: 'right' }}>
            <span style={{ fontSize: '0.9rem', color: '#666', display: 'block' }}>Availability status</span>
            <span style={{ fontSize: '1.1rem', fontWeight: 'bold', color: book.stock > 0 ? '#333' : 'red' }}>
              {book.stock > 0 ? `${book.stock} Copies in Stock` : 'Out of Stock'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetails;