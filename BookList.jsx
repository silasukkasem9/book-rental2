import React from 'react';
import BookCard from './BookCard';
import { books } from '../data/books';

const BookList = () => {
  return (
    <div className="book-list-container">
      <div className="book-list-header">
        <h2>Trending Rentals</h2>
        <p>Discover our most popular books available for rent today.</p>
      </div>
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
};

export default BookList;
