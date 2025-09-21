import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Github, FileText } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';
import { PROFILE } from '../data/content.js';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const handleHomeClick = () => {
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-card border-b-6 border-accent">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="text-3xl font-bold text-foreground hover:text-accent rounded-4xl md:p-2 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Jareonchart <span className='text-accent'> Saejang </span>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <Link
                to="/"
                onClick={handleHomeClick}
                className={`px-3 py-2 text-xl font-medium hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                  isActive('/') ? 'text-accent border-b-2 border-accent rounded-2xl' : 'text-foreground'
                }`}
              >
                Home
              </Link>
              <Link
                to="/posts"
                onClick={() => setIsMenuOpen(false)}
                className={`px-3 py-2 text-xl font-medium hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                  isActive('/posts') ? 'text-accent border-b-2 border-accent rounded-2xl' : 'text-foreground'
                }`}
              >
                Posts
              </Link>
              <Link
                to="/interests"
                onClick={() => setIsMenuOpen(false)}
                className={`px-3 py-2 text-xl font-medium hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                  isActive('/interests') ? 'text-accent border-b-2 border-accent rounded-2xl' : 'text-foreground'
                }`}
              >
                Interests
              </Link>
              <a
                href= "https://github.com/Jaroenchart-Saejang"
                target="_blank"
                rel="noreferrer noopener"
                className="p-2 text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                aria-label="GitHub"
              >
                <Github className="h-7 w-7" />
              </a>
              <a
                href= ".\public\JAROENCHART SAEJANG_CV.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="p-2 text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                aria-label="CV"
              >
                <FileText className="h-7 w-7" />
              </a>
              <ThemeToggle />
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card border-t-2 border-accent">
              <Link
                to="/"
                onClick={handleHomeClick}
                className={`block px-3 py-2 text-base font-medium hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                  isActive('/') ? 'text-accent border-l-4 border-accent rounded-2xl' : 'text-foreground'
                }`}
              >
                Home
              </Link>
              <Link
                to="/posts"
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 text-base font-medium hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                  isActive('/posts') ? 'text-accent border-l-4 border-accent rounded-2xl' : 'text-foreground'
                }`}
              >
                Posts
              </Link>
              <Link
                to="/passions"
                onClick={() => setIsMenuOpen(false)}
                className={`block px-3 py-2 text-base font-medium hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                  isActive('/passions') ? 'text-accent border-l-4 border-accent rounded-2xl' : 'text-foreground'
                }`}
              >
                Passions
              </Link>
              <div className="flex space-x-4 px-3 py-2">
                <a
                  href= "https://github.com/Jaroenchart-Saejang"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="p-2 text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href= ".\public\JAROENCHART SAEJANG_CV.pdf"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="p-2 text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
                  aria-label="CV"
                >
                  <FileText className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;