'use client';

import React from 'react';
import Carousel, { CarouselCard } from './Carousel';

const CarouselDemo: React.FC = () => {
  // Example carousel content based on spec
  const carouselItems: CarouselCard[] = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=400&h=400&fit=crop',
      title: 'Certificate of Craft',
      description: 'Discover the artistry behind every piece',
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=400&h=400&fit=crop',
      title: 'Personalisation',
      description: 'Make it uniquely yours with custom touches',
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1495525794519-5a60a402b4e9?w=400&h=400&fit=crop',
      title: 'Make an Appointment',
      description: 'Visit us for a personalized consultation',
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=400&fit=crop',
      title: 'Exclusive Collections',
      description: 'Browse our latest curated selections',
    },
    {
      id: '5',
      image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400&h=400&fit=crop',
      title: 'Bespoke Services',
      description: 'Premium craftsmanship tailored to you',
    },
  ];

  const handleCardClick = (card: CarouselCard) => {
    console.log('Clicked card:', card);
    // Navigate to detail page or show modal
  };

  return (
    <div className="w-full">
      <Carousel
        cards={carouselItems}
        title="Our Collections"
        cardWidth={320}
        showDots={true}
        showArrows={true}
        onCardClick={handleCardClick}
      />
    </div>
  );
};

export default CarouselDemo;
