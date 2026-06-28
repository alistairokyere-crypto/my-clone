'use client';

import React, { useState } from 'react';
import Navigation from './Navigation';
import HeaderIcons from './HeaderIcons';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative w-full">
      {/* Desktop Header */}
      <div className="hidden md:flex h-24 bg-transparent px-4 py-3 justify-between items-center">
        {/* Logo */}
        <div className="flex-shrink-0">
          <svg
            viewBox="0 0 48 48"
            width="40"
            height="40"
            xmlns="http://www.w3.org/2000/svg"
            className="text-black"
          >
            <path
              fill="currentColor"
              d="M12 8h2v32h-2V8zm10 0h2v32h-2V8zm10 0h2v32h-2V8z"
            />
          </svg>
        </div>

        {/* Desktop Navigation */}
        <Navigation isMobile={false} />

        {/* Action Icons */}
        <HeaderIcons isMobile={false} />
      </div>

      {/* Mobile Header */}
      <div className="md:hidden flex h-16 bg-transparent px-4 py-3 justify-between items-center">
        {/* Hamburger Menu */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Mobile Logo */}
        <div className="flex-shrink-0">
          <svg
            viewBox="0 0 48 48"
            width="32"
            height="32"
            xmlns="http://www.w3.org/2000/svg"
            className="text-black"
          >
            <path
              fill="currentColor"
              d="M12 8h2v32h-2V8zm10 0h2v32h-2V8zm10 0h2v32h-2V8z"
            />
          </svg>
        </div>

        {/* Mobile Action Icons */}
        <HeaderIcons isMobile={true} />
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <Navigation isMobile={true} />
        </div>
      )}
    </header>
  );
}
