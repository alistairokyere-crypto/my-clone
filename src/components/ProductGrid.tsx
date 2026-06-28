'use client';

import React, { useCallback } from 'react';
import ProductCard, { ProductCardProps } from './ProductCard';

export interface ProductGridProps {
  title: string;
  subtitle?: string;
  products: ProductCardProps[];
  ctaLabel?: string;
  ctaUrl?: string;
  onCardClick?: (productId: string) => void;
  onWishlistClick?: (productId: string, inWishlist: boolean) => void;
  onCtaClick?: () => void;
}

export default function ProductGrid({
  title,
  subtitle,
  products,
  ctaLabel = 'DISCOVER',
  ctaUrl = '#',
  onCardClick,
  onWishlistClick,
  onCtaClick,
}: ProductGridProps) {
  const handleCardClick = useCallback(
    (productId: string) => {
      if (onCardClick) {
        onCardClick(productId);
      }
    },
    [onCardClick]
  );

  const handleWishlistClick = useCallback(
    (productId: string, inWishlist: boolean) => {
      if (onWishlistClick) {
        onWishlistClick(productId, inWishlist);
      }
    },
    [onWishlistClick]
  );

  const handleCtaClick = () => {
    if (onCtaClick) {
      onCtaClick();
    } else if (ctaUrl !== '#') {
      window.location.href = ctaUrl;
    }
  };

  return (
    <section className="w-full py-12 md:py-24 bg-white px-4 md:px-8 lg:px-8">
      {/* Section Header */}
      <div className="mb-6 md:mb-8 lg:mb-8 text-center">
        <h2
          className="text-2xl md:text-3xl lg:text-3xl font-bold text-black uppercase tracking-normal"
          style={{
            fontFamily: 'bottegaveneta-bold-webfont, Arial, sans-serif',
            fontSize: 'clamp(21px, 5vw, 21px)',
            fontWeight: 700,
            marginBottom: '8px',
          }}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            className="text-sm md:text-base text-gray-700"
            style={{
              fontFamily: 'bottegaveneta-regular-webfont, Arial, sans-serif',
              fontSize: '14px',
              color: 'rgb(39, 39, 39)',
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Grid Container */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-4 w-full"
        style={{
          gap: '16px',
          padding: '32px 0 48px 0',
        }}
      >
        {products.map((product) => (
          <ProductCard
            key={product.id}
            {...product}
            onCardClick={handleCardClick}
            onWishlistClick={handleWishlistClick}
          />
        ))}
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-6 md:mt-8 lg:mt-8">
        <button
          onClick={handleCtaClick}
          className="px-8 md:px-10 lg:px-10 py-3 md:py-4 lg:py-4 bg-black text-white font-medium uppercase text-sm md:text-base transition-all duration-300 hover:bg-gray-900 active:bg-black focus:outline-none focus:ring-2 focus:ring-pink-600 focus:ring-offset-2"
          style={{
            fontFamily: 'bottegaveneta-regular-webfont, Arial, sans-serif',
            fontSize: '14px',
            borderRadius: '0px',
            cursor: 'pointer',
            padding: '14px 28px',
          }}
          aria-label={ctaLabel}
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
