'use client';

import React, { useState } from 'react';

interface NavigationProps {
  isMobile: boolean;
}

const navItems = [
  { label: 'New', href: '#' },
  { label: 'Highlights', href: '#' },
  { label: 'Barbara', href: '#' },
  { label: 'Andiamo', href: '#' },
  { label: 'Woven Mycelium', href: '#' },
  { label: 'Charlotte', href: '#' },
  { label: 'Travel edit', href: '#' },
  { label: 'Bags', href: '#' },
  { label: 'Shoes', href: '#' },
];

interface SubMenu {
  label: string;
  href: string;
}

const dropdownMenus: Record<string, SubMenu[]> = {
  'Bags': [
    { label: 'All Bags', href: '#' },
    { label: 'Shoulder Bags', href: '#' },
    { label: 'Crossbody', href: '#' },
    { label: 'Totes', href: '#' },
  ],
  'Shoes': [
    { label: 'All Shoes', href: '#' },
    { label: 'Heels', href: '#' },
    { label: 'Flats', href: '#' },
    { label: 'Boots', href: '#' },
  ],
};

export default function Navigation({ isMobile }: NavigationProps) {
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  if (isMobile) {
    return (
      <nav className="w-full py-4 px-4">
        <ul className="space-y-4">
          {navItems.map((item) => (
            <li key={item.label}>
              <button
                onClick={() =>
                  setActiveDropdown(
                    activeDropdown === item.label ? null : item.label
                  )
                }
                className="w-full text-left text-black text-sm font-normal leading-tight hover:text-gray-600 transition-colors"
              >
                {item.label}
              </button>
              {activeDropdown === item.label &&
                dropdownMenus[item.label] && (
                  <ul className="mt-2 ml-4 space-y-2 border-l border-gray-200 pl-4">
                    {dropdownMenus[item.label].map((subItem) => (
                      <li key={subItem.label}>
                        <a
                          href={subItem.href}
                          className="text-xs text-gray-600 hover:text-black transition-colors"
                        >
                          {subItem.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
            </li>
          ))}
        </ul>
      </nav>
    );
  }

  return (
    <nav className="flex gap-8">
      {navItems.map((item) => (
        <div
          key={item.label}
          className="relative group"
          onMouseEnter={() => setActiveDropdown(item.label)}
          onMouseLeave={() => setActiveDropdown(null)}
        >
          {/* Nav Item */}
          <a
            href={item.href}
            className="text-black text-sm font-normal leading-tight
              hover:text-gray-700 transition-colors
              pb-1 border-b-2 border-transparent hover:border-gray-400"
          >
            {item.label}
          </a>

          {/* Dropdown Menu */}
          {dropdownMenus[item.label] && (
            <div
              className="absolute left-0 top-full mt-2 bg-white rounded-sm shadow-lg
                opacity-0 invisible group-hover:opacity-100 group-hover:visible
                transition-all duration-200 min-w-48 z-50"
            >
              <ul className="py-3">
                {dropdownMenus[item.label].map((subItem, index) => (
                  <li key={subItem.label}>
                    <a
                      href={subItem.href}
                      className="block px-4 py-2 text-black text-sm font-normal
                        hover:bg-gray-50 hover:text-gray-700 transition-colors
                        first:pt-3 last:pb-3"
                    >
                      {subItem.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
