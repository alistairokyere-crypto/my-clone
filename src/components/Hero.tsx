'use client';

import React from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section
      className="relative w-screen h-[80vh] md:h-[70vh] lg:h-[80vh] overflow-hidden bg-black flex items-center justify-center"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/images/hero-bg.jpg"
          alt="Bottega Veneta hero image"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 sm:px-6 md:px-8 max-w-3xl">
        {/* Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white uppercase tracking-tight leading-tight"
          style={{
            fontFamily: 'bottegaveneta-bold-webfont, Arial, sans-serif',
            color: 'rgb(255, 255, 255)',
          }}
        >
          IL MIO
        </h1>

        {/* Subheading */}
        <p
          className="mt-3 sm:mt-4 md:mt-6 text-base sm:text-lg md:text-xl text-white font-normal"
          style={{
            fontFamily: 'bottegaveneta-regular-webfont, Arial, sans-serif',
            color: 'rgb(255, 255, 255)',
          }}
        >
          Discover the art of luxury
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 sm:mt-10 md:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6">
          {/* Primary Button */}
          <Button
            className="px-7 sm:px-8 py-3 sm:py-4 text-white font-semibold uppercase text-sm sm:text-base bg-black hover:bg-[rgb(39,39,39)] border-0 rounded-none transition-colors duration-300"
            style={{
              fontFamily: 'bottegaveneta-regular-webfont, Arial, sans-serif',
              backgroundColor: 'rgb(0, 0, 0)',
              color: 'rgb(255, 255, 255)',
              borderRadius: '0px',
              padding: '14px 28px',
              fontSize: '14px',
              fontWeight: 400,
            }}
            onClick={() => {
              // Navigate to women's collection or shop
              window.location.href = '/shop';
            }}
          >
            DISCOVER
          </Button>

          {/* Secondary Button */}
          <Button
            variant="outline"
            className="px-7 sm:px-8 py-3 sm:py-4 text-white font-semibold uppercase text-sm sm:text-base border border-white bg-transparent hover:bg-white/10 rounded-none transition-colors duration-300"
            style={{
              fontFamily: 'bottegaveneta-regular-webfont, Arial, sans-serif',
              color: 'rgb(255, 255, 255)',
              borderRadius: '0px',
              borderColor: 'rgb(255, 255, 255)',
              borderWidth: '1px',
              padding: '14px 28px',
              fontSize: '14px',
              fontWeight: 400,
            }}
            onClick={() => {
              // Navigate to collections
              window.location.href = '/collections';
            }}
          >
            EXPLORE
          </Button>
        </div>
      </div>

      {/* Scroll Indicator (optional) */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 animate-bounce"
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </section>
  );
}
