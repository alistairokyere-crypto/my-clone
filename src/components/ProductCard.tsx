'use client';

import React, { useState } from 'react';
import Image from 'next/image';

export interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  currency?: string;
  image: {
    src: string;
    alt: string;
    width?: number;
    height?: number;
  };
  url?: string;
  badge?: {
    label: string;
    color?: string;
  };
  onCardClick?: (id: string) => void;
  onWishlistClick?: (id: string, inWishlist: boolean) => void;
  inWishlist?: boolean;
}

export default function ProductCard({
  id,
  name,
  price,
  currency = 'GBP',
  image,
  url = '#',
  badge,
  onCardClick,
  onWishlistClick,
  inWishlist = false,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(inWishlist);

  const handleCardClick = () => {
    if (onCardClick) {
      onCardClick(id);
    } else if (url !== '#') {
      window.location.href = url;
    }
  };

  const handleWishlistClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const newState = !isWishlisted;
    setIsWishlisted(newState);
    if (onWishlistClick) {
      onWishlistClick(id, newState);
    }
  };

  const formatPrice = (amount: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div
      className="relative w-full cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleCardClick();
        }
      }}
      aria-label={`${name} product card, price ${formatPrice(price)}`}
    >
      {/* Image Container */}
      <div className="relative w-full aspect-square overflow-hidden bg-gray-100">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover object-center transition-transform duration-300 ease-in-out group-hover:scale-105"
          sizes="(max-width: 390px) 100vw, (max-width: 768px) 50vw, (max-width: 1440px) 25vw, 25vw"
          priority={false}
          loading="lazy"
          quality={80}
        />

        {/* Badge */}
        {badge && (
          <div
            className="absolute top-4 right-4 px-2 py-1 text-white text-xs font-medium"
            style={{
              backgroundColor: badge.color || 'rgb(213, 36, 132)',
            }}
            aria-label={`${badge.label} badge`}
          >
            {badge.label}
          </div>
        )}

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistClick}
          className="absolute top-4 left-4 p-2 rounded-none bg-white bg-opacity-80 hover:bg-opacity-100 transition-all duration-200 hover:scale-110"
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={isWishlisted ? 'rgb(213, 36, 132)' : 'none'}
            stroke={isWishlisted ? 'rgb(213, 36, 132)' : 'rgb(0, 0, 0)'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="transition-colors duration-200"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>

        {/* Hover Overlay Text (optional) */}
        {isHovered && (
          <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
      </div>

      {/* Product Info */}
      <div className="py-2 px-0">
        <h3
          className="text-sm font-normal text-black leading-6 font-bottegaveneta"
          style={{
            fontFamily: 'bottegaveneta-regular-webfont, Arial, sans-serif',
            fontSize: '14px',
            marginTop: '8px',
          }}
        >
          {name}
        </h3>
        <p
          className="text-sm font-normal text-black font-bottegaveneta"
          style={{
            fontFamily: 'bottegaveneta-regular-webfont, Arial, sans-serif',
            fontSize: '14px',
            marginTop: '4px',
          }}
        >
          {formatPrice(price)}
        </p>
      </div>
    </div>
  );
}
