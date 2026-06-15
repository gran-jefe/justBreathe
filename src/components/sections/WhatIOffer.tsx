'use client';

import Link from 'next/link';
import { MessageCircle, Users, BookOpen } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';
import Button from '@/components/ui/Button';
import { WHATSAPP_URL } from '@/lib/config';

const services = [
  {
    icon: MessageCircle,
    title: '1-on-1 Coaching Session',
    description: 'A safe, focused 60 minutes just for you',
    price: '₦8,000',
    cta: 'Book now',
    isPaid: true,
  },
  {
    icon: Users,
    title: 'WhatsApp Community',
    description: 'Weekly tools, check-ins, and a space that gets it',
    price: '₦2,500/month',
    cta: 'Join the community',
    isPaid: true,
  },
  {
    icon: BookOpen,
    title: 'Resources',
    description: 'Guides, prompts, and tools you can use today',
    price: null,
    cta: 'Get started',
    isPaid: false,
  },
];

export default function WhatIOffer() {
  return (
    <section id="offer" className="py-16 sm:py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-brand-text mb-4">
            What I Offer
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <AnimatedSection key={idx} delay={idx * 0.15}>
                <div className="bg-white rounded-xl p-6 sm:p-8 border-l-4 border-l-brand-lavender hover:border-l-brand-accent hover:shadow-lg transition-all h-full flex flex-col">
                  <Icon className="w-10 h-10 text-brand-icon mb-4" />
                  <h3 className="text-lg sm:text-xl font-display font-bold text-brand-text mb-2">
                    {service.title}
                  </h3>
                  <p className="text-brand-text mb-6 flex-grow">{service.description}</p>

                  {service.price && (
                    <div className="mb-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          service.isPaid
                            ? 'bg-brand-accent/10 text-brand-accent'
                            : 'bg-brand-lavender/30 text-brand-text'
                        }`}
                      >
                        {service.price}
                      </span>
                    </div>
                  )}

                  {!service.isPaid ? (
                    <Link href="/resources" className="w-full">
                      <Button variant={service.isPaid ? 'filled' : 'outlined'} className="w-full">
                        {service.cta}
                      </Button>
                    </Link>
                  ) : (
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full"
                    >
                      <Button variant={service.isPaid ? 'filled' : 'outlined'} className="w-full">
                        {service.cta}
                      </Button>
                    </a>
                  )}
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
