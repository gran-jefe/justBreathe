'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';

const cards = [
  {
    stat: '1 in 3',
    description: 'Nigerian students experience anxiety',
  },
  {
    stat: 'In silence',
    description: 'Most suffer alone with no safe space to turn to',
  },
  {
    stat: 'Not lazy',
    description: 'You are overloaded, not lacking',
  },
];

export default function ProblemCards() {
  return (
    <section className="bg-brand-lavender py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.15}>
              <div className="bg-white rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl sm:text-4xl font-display font-bold text-brand-accent mb-3">
                  {card.stat}
                </div>
                <p className="text-base sm:text-lg text-brand-text font-medium">{card.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
