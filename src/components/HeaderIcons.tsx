'use client';

import React, { useState } from 'react';

interface HeaderIconsProps {
  isMobile: boolean;
}

export default function HeaderIcons({ isMobile }: HeaderIconsProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const iconClass = isMobile
    ? 'w-5 h-5'
    : 'w-6 h-6';

  const containerClass = isMobile
    ? 'flex gap-3'
    : 'flex gap-6';

  return (
    <div className={containerClass}>
      {/* Search Icon */}
      <button
        onClick={() => setIsSearchOpen(!isSearchOpen)}
        className="text-black hover:text-gray-700 transition-colors p-1 rounded-md
          hover:bg-gray-100"
        aria-label="Search"
      >
        <svg
          className={iconClass}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.5 5.5a7.5 7.5 0 0010.5 10.5z"
          />
        </svg>
      </button>

      {/* Search Modal */}
      {isSearchOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-gray-200 shadow-lg">
          <div className="max-w-6xl mx-auto px-4 py-4">
            <input
              type="text"
              placeholder="Search products..."
              autoFocus
              onBlur={() => setIsSearchOpen(false)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md
                focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>
        </div>
      )}

      {/* Account Icon */}
      <a
        href="#"
        className="text-black hover:text-gray-700 transition-colors p-1 rounded-md
          hover:bg-gray-100"
        aria-label="Account"
      >
        <svg
          className={iconClass}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
          />
        </svg>
      </a>

      {/* Wishlist/Heart Icon */}
      <button
        className="text-black hover:text-gray-700 transition-colors p-1 rounded-md
          hover:bg-gray-100"
        aria-label="Wishlist"
      >
        <svg
          className={iconClass}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 8.25c0-1.085-.945-2.025-2.25-2.25H5.25C4.061 6 3 7.083 3 8.25v11.25c0 1.085.945 2.025 2.25 2.25h13.5c1.305 0 2.25-.945 2.25-2.25V8.25z"
          />
        </svg>
      </button>

      {/* Cart Icon */}
      <button
        onClick={() => setIsCartOpen(!isCartOpen)}
        className="text-black hover:text-gray-700 transition-colors p-1 rounded-md
          hover:bg-gray-100 relative"
        aria-label="Shopping cart"
      >
        <svg
          className={iconClass}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 00-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.461 1.119 1.007zM8.25 16.5a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm6 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
          />
        </svg>
        <span className="absolute top-0 right-0 bg-black text-white text-xs rounded-full
          w-5 h-5 flex items-center justify-center">
          0
        </span>
      </button>

      {/* Cart Dropdown */}
      {isCartOpen && (
        <div className="absolute top-full right-0 bg-white border border-gray-200 rounded-md shadow-lg w-80 z-50">
          <div className="p-4">
            <h3 className="text-sm font-semibold text-black mb-4">Shopping Cart</h3>
            <p className="text-gray-600 text-sm text-center py-8">
              Your cart is empty
            </p>
            <button
              className="w-full py-2 bg-black text-white text-sm rounded-md
                hover:bg-gray-800 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
