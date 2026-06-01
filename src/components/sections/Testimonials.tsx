'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';

const testimonials = [
  {
    quote: 'I finally felt like someone understood what university in Nigeria actually feels like.',
    name: 'Zainab',
    university: '300L, University of Lagos',
  },
  {
    quote: 'The Sunday voice note gets me through every week. I actually look forward to it.',
    name: 'Chisom',
    university: '200L, Covenant University',
  },
  {
    quote: "I didn't know I was burnt out until K helped me see it. Everything changed after that.",
    name: 'Kemi',
    university: 'Final year, OAU',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-brand-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-4">
            What students are saying
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, idx) => (
            <AnimatedSection key={idx} delay={idx * 0.15}>
              <div className="bg-white/8 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-white/10">
                <div className="text-4xl sm:text-5xl font-display text-brand-lavender mb-4">
                  {`"`}
                </div>
                <p className="text-white mb-6 text-base sm:text-lg italic">
                  {testimonial.quote}
                </p>
                <div>
                  <p className="font-display font-bold text-white text-lg">
                    {testimonial.name}
                  </p>
                  <p className="text-brand-lavender text-sm">{testimonial.university}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
