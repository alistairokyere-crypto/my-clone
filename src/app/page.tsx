'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProductGrid from '@/components/ProductGrid';
import Carousel from '@/components/Carousel';
import Footer from '@/components/Footer';
import { ProductCardProps } from '@/components/ProductCard';

const featuredProducts: ProductCardProps[] = [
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
    url: '/products/jodie',
    badge: { label: 'NEW', color: 'rgb(213, 36, 132)' },
  },
  {
    id: 'product-2',
    name: 'Knot Intrecciato Leather Tote',
    price: 3200,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&h=500&fit=crop',
      alt: 'Knot Intrecciato Leather Tote',
      width: 500,
      height: 500,
    },
    url: '/products/knot',
  },
  {
    id: 'product-3',
    name: 'Leather Crossbody Bag',
    price: 2200,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1595777712802-192cc35a3118?w=500&h=500&fit=crop',
      alt: 'Leather Crossbody Bag',
      width: 500,
      height: 500,
    },
    url: '/products/crossbody',
  },
  {
    id: 'product-4',
    name: 'Woven Leather Shoulder Bag',
    price: 2600,
    currency: 'GBP',
    image: {
      src: 'https://images.unsplash.com/photo-1566150905458-1bf049841556?w=500&h=500&fit=crop',
      alt: 'Woven Leather Shoulder Bag',
      width: 500,
      height: 500,
    },
    url: '/products/woven',
  },
];

const carouselCards = [
  { id: '1', title: 'Summer Collection', image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=800&h=600&fit=crop' },
  { id: '2', title: 'Leather Craftsmanship', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=600&fit=crop' },
  { id: '3', title: 'Heritage Design', image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&h=600&fit=crop' },
  { id: '4', title: 'Luxury Innovation', image: 'https://images.unsplash.com/photo-1595777712802-192cc35a3118?w=800&h=600&fit=crop' },
];

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <ProductGrid
        title="Featured Collection"
        subtitle="Discover our curated selection"
        products={featuredProducts}
        ctaLabel="View All"
        ctaUrl="/shop"
        onCardClick={(productId) => console.log('Clicked:', productId)}
        onWishlistClick={(productId) => console.log('Wishlist:', productId)}
        onCtaClick={() => console.log('CTA clicked')}
      />
      <Carousel
        cards={carouselCards}
        onCardClick={(card) => console.log('Carousel:', card.title)}
      />
      <Footer />
    </>
  );
}
