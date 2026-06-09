import React from 'react';
import BookList from './components/BookList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="brand-icon">📚</span>
          <h1>Book<span className="highlight">Paradise</span></h1>
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#catalog">Catalog</a></li>
          <li><a href="#about">About</a></li>
        </ul>
        <button className="login-btn">Sign In</button>
      </nav>

      <main className="main-content">
        <header className="hero-section">
          <div className="hero-content">
            <h1>Unlock Infinite Worlds, One Page at a Time</h1>
            <p>Premium book rentals delivered straight to your door. Dive into bestsellers, classics, and hidden gems.</p>
            <button className="cta-btn">Explore Catalog</button>
          </div>
        </header>

        <section id="catalog">
          <BookList />
        </section>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} BookParadise. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
