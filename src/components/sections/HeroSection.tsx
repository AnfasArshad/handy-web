import React from 'react';
import Button from '@/components/ui/Button';
import HeroMark from './HeroMark';
import Highlight from '@/components/ui/Highlight';

export default function HeroSection() {
  return (
    <section id="home" className="relative bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-24 pb-20 sm:pt-28 sm:pb-24 lg:min-h-[min(54rem,100svh)] flex flex-col items-center justify-center text-center">
        <HeroMark className="h-56 sm:h-72 w-full" />
        <h1 className="relative mt-8 sm:mt-10 text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-balance leading-[1.05]">
          Technology that feels <Highlight sweep>simple.</Highlight>
        </h1>
        <p className="relative mt-6 max-w-2xl text-xl sm:text-2xl font-semibold text-slate-500 text-balance leading-snug">
          We&rsquo;re a technology company. We build modern, secure platforms
          that people enjoy using, and you can try yours within days.
        </p>
        <div className="relative mt-8">
          <Button variant="primary" size="lg" asLink href="#contact">
            Talk to us
          </Button>
        </div>
      </div>
    </section>
  );
}
