'use client';

import ProductGrid from '@/components/ProductGrid';
import { ProductCardProps } from '@/components/ProductCard';

// Sample product data based on spec
const sampleProducts: ProductCardProps[] = [
  {
    id: 'product-1',
    name: 'Jodie Intrecciato Shoulder Bag',
    price: 2800,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
      alt: 'Jodie Intrecciato Shoulder Bag',
      width: 500,
      height: 500,
    },
    url: '/products/jodie-intrecciato-1',
    badge: {
      label: 'NEW',
      color: 'rgb(213, 36, 132)',
    },
  },
  {
    id: 'product-2',
    name: 'Cabbage Leather Tote',
    price: 3200,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop',
      alt: 'Cabbage Leather Tote',
      width: 500,
      height: 600,
    },
    url: '/products/cabbage-tote-1',
  },
  {
    id: 'product-3',
    name: 'Pouch 20 Intrecciato',
    price: 1950,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1543163521-9145f931371e?w=500&h=500&fit=crop',
      alt: 'Pouch 20 Intrecciato',
      width: 500,
      height: 500,
    },
    url: '/products/pouch-20-intrecciato',
    badge: {
      label: 'SALE',
      color: 'rgb(213, 36, 132)',
    },
  },
  {
    id: 'product-4',
    name: 'Cassette Shoulder Bag',
    price: 4200,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&h=500&fit=crop',
      alt: 'Cassette Shoulder Bag',
      width: 500,
      height: 500,
    },
    url: '/products/cassette-shoulder-1',
  },
  {
    id: 'product-5',
    name: 'Bottega Intrecciato Knot',
    price: 2100,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop',
      alt: 'Bottega Intrecciato Knot',
      width: 500,
      height: 500,
    },
    url: '/products/bottega-knot-1',
  },
  {
    id: 'product-6',
    name: 'Leather Crossbody Bag',
    price: 2400,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=600&fit=crop',
      alt: 'Leather Crossbody Bag',
      width: 500,
      height: 600,
    },
    url: '/products/crossbody-1',
  },
  {
    id: 'product-7',
    name: 'Woven Leather Clutch',
    price: 1800,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1543163521-9145f931371e?w=500&h=500&fit=crop',
      alt: 'Woven Leather Clutch',
      width: 500,
      height: 500,
    },
    url: '/products/woven-clutch-1',
  },
  {
    id: 'product-8',
    name: 'Premium Tote Bag',
    price: 3600,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=500&h=500&fit=crop',
      alt: 'Premium Tote Bag',
      width: 500,
      height: 500,
    },
    url: '/products/premium-tote-1',
  },
];

export default function ComponentsPage() {
  const handleCardClick = (productId: string) => {
    console.log('Card clicked:', productId);
  };

  const handleWishlistClick = (productId: string, inWishlist: boolean) => {
    console.log('Wishlist toggled:', productId, inWishlist);
  };

  const handleCtaClick = () => {
    console.log('CTA clicked');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Women's Selection Grid */}
      <ProductGrid
        title="WOMEN'S SELECTION"
        subtitle="Discover our curated collection of premium leather goods"
        products={sampleProducts.slice(0, 4)}
        ctaLabel="SHOP WOMEN'S SELECTION"
        ctaUrl="/collections/womens"
        onCardClick={handleCardClick}
        onWishlistClick={handleWishlistClick}
        onCtaClick={handleCtaClick}
      />

      {/* Men's Selection Grid */}
      <ProductGrid
        title="MEN'S SELECTION"
        subtitle="Explore our exclusive menswear collection"
        products={sampleProducts.slice(4, 8)}
        ctaLabel="SHOP MEN'S SELECTION"
        ctaUrl="/collections/mens"
        onCardClick={handleCardClick}
        onWishlistClick={handleWishlistClick}
        onCtaClick={handleCtaClick}
      />
    </div>
  );
}
