'use client';

import { Search, CalendarDays, Heart } from 'lucide-react';
import AnimatedSection from '@/components/ui/AnimatedSection';

const steps = [
  {
    number: 1,
    icon: Search,
    title: 'Reach out anonymously',
    description: "Send a message on WhatsApp without pressure. You don't have to tell me anything you're not ready for.",
  },
  {
    number: 2,
    icon: CalendarDays,
    title: 'We find what you need',
    description: "Whether it's a quick chat, a full session, or just someone who gets it - we figure out the best fit together.",
  },
  {
    number: 3,
    icon: Heart,
    title: 'You start to breathe again',
    description: 'With a plan that actually works for your life, in your timeline, at your pace.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-24 bg-brand-lavender">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-brand-text mb-4">
            How It Works
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-stretch gap-8 relative">
          {/* Desktop dotted line connector */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-0.5 border-t-2 border-dashed border-brand-text/30 -z-10" />

          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <AnimatedSection key={idx} delay={idx * 0.15} className="flex-1">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-white border-4 border-brand-text flex items-center justify-center mb-4 z-10">
                    <span className="text-2xl font-display font-bold text-brand-text">{step.number}</span>
                  </div>
                  <Icon className="w-8 h-8 text-brand-icon mb-4" />
                  <h3 className="text-lg sm:text-xl font-display font-bold text-brand-text mb-2">
                    {step.title}
                  </h3>
                  <p className="text-brand-text text-sm sm:text-base">{step.description}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
