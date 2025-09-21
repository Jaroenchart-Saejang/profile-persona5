import React from 'react';
import { Link } from 'react-router-dom';
import { Github, FileText } from 'lucide-react';
import { PROFILE } from '../data/content.js';

function Footer() {
  const currentYear = new Date().getFullYear();

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <footer className="bg-card border-t-4 border-accent">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-foreground">
              © {currentYear} {PROFILE.name}
            </p>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link
              to="/"
              onClick={handleHomeClick}
              className="text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Home
            </Link>
            <Link
              to="/posts"
              className="text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            >
              Posts
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="text-foreground hover:text-accent focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="CV"
            >
              <FileText className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;