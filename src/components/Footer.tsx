'use client';

import React, { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [agreedToPolicy, setAgreedToPolicy] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email && agreedToPolicy) {
      setSubscribed(true);
      setEmail('');
      setAgreedToPolicy(false);
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="w-full bg-black">
      {/* Main Footer */}
      <div className="w-full px-8 py-12 md:px-8 md:py-8 sm:px-4 sm:py-6">
        {/* Footer Grid */}
        <div className="grid grid-cols-5 gap-6 md:grid-cols-2 sm:grid-cols-1 max-w-7xl mx-auto">
          {/* Column 1: Brand / About */}
          <div className="flex flex-col">
            <h3 className="text-white text-sm font-bold uppercase mb-3 tracking-wider">
              About
            </h3>
            <div className="space-y-2">
              <p className="text-gray-400 text-xs font-normal leading-relaxed">
                Founded in 1966, Bottega Veneta is a leader in Italian luxury
                leather goods. Our collections balance Venetian traditions with
                contemporary design.
              </p>
              <p className="text-gray-400 text-xs font-normal leading-relaxed">
                Every piece is crafted with precision and care, reflecting our
                commitment to excellence.
              </p>
            </div>
          </div>

          {/* Column 2: Customer Service */}
          <div className="flex flex-col">
            <h3 className="text-white text-sm font-bold uppercase mb-3 tracking-wider">
              Customer Service
            </h3>
            <nav className="flex flex-col space-y-2">
              {[
                'Contact Us',
                'Shipping & Returns',
                'Size Guide',
                'Care Guide',
                'Store Locator',
                'Personalisation',
                'VIP Services',
              ].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-400 text-xs font-normal leading-relaxed
                    hover:text-white transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Company */}
          <div className="flex flex-col">
            <h3 className="text-white text-sm font-bold uppercase mb-3 tracking-wider">
              Company
            </h3>
            <nav className="flex flex-col space-y-2">
              {[
                'About Us',
                'Careers',
                'Press',
                'Sustainability',
                'Accessibility',
                'Cookie Settings',
                'Privacy Policy',
                'Terms & Conditions',
              ].map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-400 text-xs font-normal leading-relaxed
                    hover:text-white transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 4: Social Media */}
          <div className="flex flex-col">
            <h3 className="text-white text-sm font-bold uppercase mb-3 tracking-wider">
              Follow Us
            </h3>
            <div className="flex gap-3">
              {[
                { name: 'Instagram', href: 'https://instagram.com' },
                { name: 'Facebook', href: 'https://facebook.com' },
                { name: 'Twitter', href: 'https://twitter.com' },
                { name: 'Pinterest', href: 'https://pinterest.com' },
                { name: 'YouTube', href: 'https://youtube.com' },
              ].map(({ name, href }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="text-gray-400 hover:text-white transition-colors
                    duration-200 hover:scale-110 transform"
                >
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {name === 'Instagram' && (
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.07 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
                    )}
                    {name === 'Facebook' && (
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    )}
                    {name === 'Twitter' && (
                      <path d="M23.953 4.57a10 10 0 002.856-3.51 10.02 10.02 0 01-2.856 1.07 4.96 4.96 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    )}
                    {name === 'Pinterest' && (
                      <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.223-.937 1.58-6.694 1.58-6.694s-.4-.8-.4-1.982c0-1.857 1.007-3.25 2.262-3.25 1.066 0 1.59.8 1.59 1.757 0 1.07-.683 2.677-.998 4.158-.285 1.2.6 2.18 1.776 2.18 2.128 0 3.768-2.245 3.768-5.48 0-2.868-2.057-4.87-4.99-4.87-3.402 0-5.399 2.55-5.399 5.199 0 1.031.39 2.133 1.023 2.734.112.135.129.252.096.389l-.348 1.426c-.057.233-.187.285-.426.172-1.56-.769-2.532-3.185-2.532-5.127 0-3.765 2.737-7.23 7.892-7.23 4.144 0 7.365 2.953 7.365 6.899 0 4.12-2.598 7.433-6.212 7.433-1.215 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146 1.124.347 2.317.535 3.554.535 6.627 0 12-5.373 12-12S18.627 0 12 0z" />
                    )}
                    {name === 'YouTube' && (
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    )}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Column 5: Newsletter */}
          <div className="flex flex-col">
            <h3 className="text-white text-sm font-bold uppercase mb-3 tracking-wider">
              Newsletter
            </h3>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full h-10 bg-gray-900 border border-gray-600
                  px-3 py-2 text-white text-xs placeholder-gray-500
                  focus:border-white focus:outline-none transition-colors
                  duration-200"
              />
              <button
                type="submit"
                className="w-full h-10 bg-white text-black text-xs font-bold
                  uppercase tracking-wider hover:bg-gray-200
                  transition-colors duration-200 cursor-pointer"
              >
                Subscribe
              </button>
              <label className="flex items-start gap-2 mt-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreedToPolicy}
                  onChange={(e) => setAgreedToPolicy(e.target.checked)}
                  className="mt-0.5"
                />
                <span className="text-gray-400 text-xs leading-tight">
                  I agree to the privacy policy
                </span>
              </label>
              {subscribed && (
                <p className="text-green-400 text-xs mt-1">
                  Thank you for subscribing!
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Footer Strip */}
      <div
        className="w-full bg-black border-t border-gray-800 px-8 py-4
        md:px-8 sm:px-4"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center md:flex-col sm:flex-col md:gap-4 sm:gap-4">
          {/* Copyright */}
          <p className="text-gray-500 text-xs font-normal">
            © {currentYear} Bottega Veneta. All rights reserved.
          </p>

          {/* Payment Methods */}
          <div className="flex gap-3 items-center">
            {['Visa', 'Mastercard', 'Amex', 'PayPal'].map((method) => (
              <div
                key={method}
                className="w-8 h-6 bg-gray-800 rounded flex items-center
                  justify-center text-gray-500 text-xs font-semibold"
              >
                {method[0]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
