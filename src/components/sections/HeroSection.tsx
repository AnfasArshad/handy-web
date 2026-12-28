import React from 'react';
import Button from '@/components/ui/Button';
import BoltMark from '@/components/ui/BoltMark';

export default function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-brand-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 lg:min-h-[min(50rem,100svh)]">
        <div className="relative z-10 lg:col-span-7 pt-32 sm:pt-40 lg:pb-24 lg:self-center">
          <h1 className="text-[2.6rem] sm:text-6xl xl:text-7xl font-semibold font-stretch-expanded tracking-tight text-balance leading-[1.04]">
            Technology with security at its heart
          </h1>
          <p className="mt-7 max-w-xl text-lg sm:text-xl text-brand-blue-100 leading-relaxed">
            HandySof is a technology company. We build digital platforms that
            are secure from day one and easy to use, starting with a version you
            can try within days.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button variant="teal" size="lg" asLink href="#contact">
              Talk to us
            </Button>
            <Button variant="onDark" size="lg" asLink href="#security">
              See how we protect your data
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 relative h-72 sm:h-96 mt-16 lg:mt-0 lg:h-auto">
          <BoltMark className="absolute top-0 right-4 w-60 sm:w-80 lg:right-0 lg:top-24 lg:w-[22rem] xl:w-[29rem] lg:max-w-none" />
        </div>
      </div>
    </section>
  );
}
