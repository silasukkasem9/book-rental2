import React from 'react';
import StoreInfo from './StoreInfo';

const BookCard = ({ book }) => {
  return (
    <div className="book-card">
      <div className="book-cover">
        {book.isBestSeller && <div className="badge bestseller-badge">สินค้าขายดี</div>}
        {book.stock > 0 && <div className="badge ready-badge">พร้อมขาย</div>}
        <img src={book.cover} alt={book.title} />
        <div className="book-price">${book.price.toFixed(2)} / day</div>
      </div>
      <div className="book-info">
        <h3>{book.title}</h3>
        <p className="author">by {book.author}</p>
        <p className="publish-date">Published: {book.publishDate}</p>
        <p className="status-info">Status: {book.status}</p>
        <p className="stock-info">Stock: {book.stock} items</p>
        
        <StoreInfo store={book.store} />

        <div className="book-footer">
          <span className="rating">★ {book.rating}</span>
          <button className="rent-btn" disabled={book.stock === 0}>
            {book.stock > 0 ? 'Rent Now' : 'Out of Stock'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
