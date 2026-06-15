'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function ResourceCTA() {
  return (
    <section className="py-16 sm:py-24 bg-brand-lavender">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-text mb-4">
          Not ready to book?
        </h2>
        <p className="text-base sm:text-lg text-brand-text mb-8">
          Explore our collection of resources — from the Student Anxiety Toolkit to energy mapping guides. Free and premium options available.
        </p>

        <Link href="/resources">
          <Button>Explore Resources</Button>
        </Link>
      </div>
    </section>
  );
}
