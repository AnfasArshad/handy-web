import type { Metadata } from 'next';
import React from 'react';
import Image from 'next/image';
import Architecture from '@/components/ain/Architecture';
import Button from '@/components/ui/Button';
import Highlight from '@/components/ui/Highlight';
import SectionHeading from '@/components/ui/SectionHeading';
import {
  AIN_CAPABILITIES,
  AIN_CHOICES,
  AIN_DECISIONS,
  AIN_DELIVERY,
  AIN_FOUNDATION,
  AIN_LINKS,
  AIN_SIMPLE,
  AIN_STACK,
  AIN_TIMELINE,
} from '@/data/ain';

const title = 'Ain | How HandySof built a platform for masjids';
const description =
  'Ain helps masjids manage members, families, dues and announcements. See the business needs behind it, how it is architected and how we run it.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/ain' },
  openGraph: {
    type: 'article',
    url: '/ain',
    title,
    description,
    siteName: 'HandySof',
    images: [{ url: '/images/ain-logo.png', width: 1254, height: 1254, alt: 'Ain' }],
  },
  twitter: { card: 'summary', title, description, images: ['/images/ain-logo.png'] },
};

const SECTION = 'py-24 sm:py-32 lg:py-40';
const CONTAINER = 'max-w-6xl mx-auto px-5 sm:px-8';

export default function AinPage() {
  return (
    <>
      <section className="bg-white pt-32 sm:pt-36">
        <div className={`${CONTAINER} text-center`}>
          <Image
            src="/images/ain-logo.png"
            alt="Ain"
            width={1254}
            height={1254}
            sizes="144px"
            priority
            className="mx-auto h-28 sm:h-36 w-auto"
          />
          <h1 className="mx-auto mt-8 max-w-5xl text-5xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight text-balance leading-[1.05]">
            Running a masjid, minus the <Highlight sweep>paperwork.</Highlight>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-xl sm:text-2xl font-semibold text-slate-500 text-balance leading-snug">
            Ain is our platform for members, families, dues and announcements.
            Simple to use, and built to last.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asLink href={AIN_LINKS.website}>
              Visit Ain
            </Button>
            <Button size="lg" variant="outline" asLink href={AIN_LINKS.app}>
              Open the app
            </Button>
          </div>

          <div className="relative mt-16 sm:mt-20 rounded-t-[1.75rem] bg-brand-blue-50 px-5 pt-8 sm:px-14 sm:pt-14 overflow-hidden">
            <Image
              src="/images/ain/sign-in-desktop.webp"
              alt="Ain’s sign-in screen: enter your phone number, then type the code sent by text"
              width={2880}
              height={1600}
              sizes="(max-width: 1152px) 90vw, 1040px"
              priority
              className="hidden sm:block w-full h-auto rounded-t-2xl"
            />
            <Image
              src="/images/ain/sign-in-mobile.webp"
              alt="Ain’s sign-in screen on a phone"
              width={780}
              height={1520}
              sizes="80vw"
              priority
              className="sm:hidden w-full h-auto rounded-t-2xl"
            />
          </div>
        </div>
      </section>

      <section className={`${SECTION} bg-brand-blue-50`}>
        <div className={CONTAINER}>
          <SectionHeading subtitle="A masjid looks after its members, their families and the dues that keep it running. Ain brings those scattered records into one place.">
            It starts with <Highlight>the community.</Highlight>
          </SectionHeading>
          <ul className="mt-14 sm:mt-20 grid sm:grid-cols-2 gap-4 sm:gap-5">
            {AIN_CAPABILITIES.map((item) => (
              <li key={item.title} className="rounded-[1.75rem] bg-white p-8 sm:p-10 lg:p-12">
                <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-lg sm:text-xl text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${SECTION} bg-white`}>
        <div className={CONTAINER}>
          <SectionHeading subtitle="We looked at how masjids already work, then let that decide what to build.">
            What they needed. <Highlight>What we built.</Highlight>
          </SectionHeading>
          <dl className="mt-14 sm:mt-20 border-t border-brand-blue-200">
            {AIN_DECISIONS.map((item) => (
              <div
                key={item.need}
                className="grid md:grid-cols-2 gap-3 md:gap-12 py-8 sm:py-10 border-b border-brand-blue-200"
              >
                <dt className="text-2xl sm:text-3xl font-bold leading-snug text-balance">
                  {item.need}
                </dt>
                <dd className="text-lg sm:text-xl text-slate-600 leading-relaxed">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${SECTION} bg-brand-blue-50`}>
        <div className={CONTAINER}>
          <SectionHeading subtitle="The screens stay focused and clean because the hard work happens below them.">
            Simple on top. <Highlight>Strong underneath.</Highlight>
          </SectionHeading>
          <div className="mt-14 sm:mt-20 rounded-[1.75rem] overflow-hidden">
            <div className="bg-white p-8 sm:p-12 lg:p-14">
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                What people see
              </h3>
              <ul className="mt-8 grid md:grid-cols-3 gap-8 lg:gap-12">
                {AIN_SIMPLE.map((item) => (
                  <li key={item.title}>
                    <h4 className="text-xl font-bold leading-snug">{item.title}</h4>
                    <p className="mt-1.5 text-lg text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-brand-blue-800 text-white p-8 sm:p-12 lg:p-14">
              <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                What holds it up
              </h3>
              <ul className="mt-8 grid md:grid-cols-2 gap-x-12 gap-y-9">
                {AIN_FOUNDATION.map((item) => (
                  <li key={item.title}>
                    <h4 className="text-xl font-bold leading-snug">{item.title}</h4>
                    <p className="mt-1.5 text-lg text-brand-blue-100 leading-relaxed">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={`${SECTION} bg-white`}>
        <div className={CONTAINER}>
          <SectionHeading subtitle="We started with the smallest useful version, then added to it. We still work that way.">
            One feature <Highlight>at a time.</Highlight>
          </SectionHeading>
          <ol className="mt-14 sm:mt-20 mx-auto max-w-4xl">
            {AIN_TIMELINE.map((item) => (
              <li
                key={item.title}
                className="relative border-l-4 border-brand-teal-400 pl-8 pb-12 last:pb-0 md:grid md:grid-cols-[11rem_1fr] md:gap-8"
              >
                <p className="text-lg font-semibold text-brand-teal-700 md:pt-1">{item.date}</p>
                <div>
                  <h3 className="mt-1 md:mt-0 text-2xl sm:text-3xl font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-lg text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${SECTION} bg-brand-blue-50`}>
        <div className={CONTAINER}>
          <SectionHeading subtitle="Every masjid shares the same platform, so an improvement for one reaches them all.">
            One platform. <Highlight>Many masjids.</Highlight>
          </SectionHeading>
          <div className="mt-14 sm:mt-20">
            <Architecture />
          </div>
        </div>
      </section>

      <section className={`${SECTION} bg-white`}>
        <div className={CONTAINER}>
          <SectionHeading subtitle="We didn’t reach for a starter kit. Each part has a reason to be there.">
            Technology <Highlight>chosen on purpose.</Highlight>
          </SectionHeading>
          <div className="mt-14 sm:mt-20 grid md:grid-cols-3 gap-10 lg:gap-14">
            {AIN_CHOICES.map((item) => (
              <div key={item.title}>
                <h3 className="text-2xl sm:text-3xl font-bold leading-snug text-balance">
                  {item.title}
                </h3>
                <p className="mt-3 text-lg text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
          <dl className="mt-16 sm:mt-20 pt-10 border-t border-brand-blue-200 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {AIN_STACK.map((item) => (
              <div key={item.area}>
                <dt className="text-lg text-slate-500">{item.area}</dt>
                <dd className="mt-1 text-xl font-bold leading-snug">{item.tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={`${SECTION} bg-brand-blue-50`}>
        <div className={CONTAINER}>
          <SectionHeading subtitle="Small releases only work when each one is safe, so they all take the same route.">
            From code to <Highlight>production.</Highlight>
          </SectionHeading>
          <ol className="mt-14 sm:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {AIN_DELIVERY.map((step, index) => (
              <li key={step.title}>
                <span className="block text-5xl font-extrabold text-brand-teal-600" aria-hidden="true">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-2xl font-bold leading-snug">{step.title}</h3>
                <p className="mt-2 text-lg text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={`${SECTION} bg-white`}>
        <div className={`${CONTAINER} text-center`}>
          <SectionHeading subtitle="Tell us how your organisation works today. We’ll show you what we would build first.">
            Your platform <Highlight>could be next.</Highlight>
          </SectionHeading>
          <div className="mt-10">
            <Button size="lg" asLink href="/#contact">
              Talk to us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
