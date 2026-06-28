'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface CarouselCard {
  id: string;
  image: string;
  title: string;
  description?: string;
}

interface CarouselProps {
  cards: CarouselCard[];
  title?: string;
  cardWidth?: number; // in pixels
  showDots?: boolean;
  showArrows?: boolean;
  onCardClick?: (card: CarouselCard) => void;
}

const Carousel: React.FC<CarouselProps> = ({
  cards,
  title,
  cardWidth = 320,
  showDots = true,
  showArrows = true,
  onCardClick,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  // Calculate how many cards fit in view (approximate)
  const [visibleCards, setVisibleCards] = useState(4);

  useEffect(() => {
    const updateVisibleCards = () => {
      if (scrollContainerRef.current) {
        const containerWidth = scrollContainerRef.current.offsetWidth;
        const gap = 16; // gap-4 in Tailwind = 1rem = 16px
        const padding = 64; // 32px on each side (px-8 = 32px)
        const availableWidth = containerWidth - padding;
        const cardsPerView = Math.floor(availableWidth / (cardWidth + gap));
        setVisibleCards(Math.max(1, cardsPerView));
      }
    };

    updateVisibleCards();
    window.addEventListener('resize', updateVisibleCards);
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, [cardWidth]);

  const handlePrevious = () => {
    if (scrollContainerRef.current && !isScrolling) {
      setIsScrolling(true);
      const newIndex = Math.max(0, currentIndex - visibleCards);
      setCurrentIndex(newIndex);
      scrollToIndex(newIndex);
    }
  };

  const handleNext = () => {
    if (scrollContainerRef.current && !isScrolling) {
      setIsScrolling(true);
      const maxIndex = Math.max(0, cards.length - visibleCards);
      const newIndex = Math.min(maxIndex, currentIndex + visibleCards);
      setCurrentIndex(newIndex);
      scrollToIndex(newIndex);
    }
  };

  const scrollToIndex = (index: number) => {
    if (!scrollContainerRef.current) return;

    const gap = 16;
    const padding = 32;
    const scrollPosition = index * (cardWidth + gap) - padding;

    scrollContainerRef.current.scrollTo({
      left: scrollPosition,
      behavior: 'smooth',
    });

    setTimeout(() => setIsScrolling(false), 500);
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    scrollToIndex(index);
  };

  // Touch/Swipe handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX;
    handleSwipe();
  };

  const handleSwipe = () => {
    const swipeThreshold = 50;
    const diff = touchStartX.current - touchEndX.current;

    if (Math.abs(diff) > swipeThreshold && !isScrolling) {
      if (diff > 0) {
        // Swiped left, show next
        handleNext();
      } else {
        // Swiped right, show previous
        handlePrevious();
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrevious();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, isScrolling, visibleCards]);

  const isPrevDisabled = currentIndex === 0;
  const isNextDisabled = currentIndex >= cards.length - visibleCards;

  return (
    <div className="w-full bg-white py-12">
      {title && (
        <h2 className="text-3xl font-bold text-center mb-8 px-4">{title}</h2>
      )}

      <div className="relative w-full px-8">
        {/* Previous Arrow */}
        {showArrows && (
          <button
            onClick={handlePrevious}
            disabled={isPrevDisabled}
            aria-label="Previous slide"
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 transition-all duration-200 ${
              isPrevDisabled
                ? 'opacity-30 cursor-not-allowed'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <ChevronLeft
              size={32}
              className="text-black"
              strokeWidth={1.5}
            />
          </button>
        )}

        {/* Carousel Container */}
        <div
          ref={scrollContainerRef}
          className="overflow-x-auto scroll-smooth snap-x snap-mandatory"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex gap-4">
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex-shrink-0 snap-center"
                style={{ width: `${cardWidth}px` }}
              >
                <button
                  onClick={() => onCardClick?.(card)}
                  className="w-full h-full text-left group cursor-pointer transition-all duration-200"
                  aria-label={`${card.title}: ${card.description || ''}`}
                >
                  <div className="relative overflow-hidden bg-[rgb(239,239,239)]">
                    {/* Image */}
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-auto object-cover object-center group-hover:brightness-90 transition-all duration-200"
                      loading="lazy"
                    />

                    {/* Text Overlay / Content */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-4">
                      <h3 className="font-bold text-white text-lg">
                        {card.title}
                      </h3>
                      {card.description && (
                        <p className="text-white text-sm mt-2 line-clamp-2">
                          {card.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Text Below Image */}
                  <div className="pt-4 px-2">
                    <h3 className="font-bold text-black text-lg text-center">
                      {card.title}
                    </h3>
                    {card.description && (
                      <p className="text-gray-600 text-sm mt-2 text-center">
                        {card.description}
                      </p>
                    )}
                  </div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Next Arrow */}
        {showArrows && (
          <button
            onClick={handleNext}
            disabled={isNextDisabled}
            aria-label="Next slide"
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 transition-all duration-200 ${
              isNextDisabled
                ? 'opacity-30 cursor-not-allowed'
                : 'opacity-70 hover:opacity-100'
            }`}
          >
            <ChevronRight
              size={32}
              className="text-black"
              strokeWidth={1.5}
            />
          </button>
        )}
      </div>

      {/* Pagination Dots */}
      {showDots && cards.length > 0 && (
        <div className="flex justify-center gap-2 mt-8">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`rounded-full transition-all duration-200 cursor-pointer ${
                index === currentIndex
                  ? 'w-3 h-3 bg-black'
                  : 'w-3 h-3 bg-[rgb(200,200,200)] hover:bg-gray-400'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Carousel;
