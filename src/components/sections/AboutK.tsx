'use client';

import AnimatedSection from '@/components/ui/AnimatedSection';

export default function AboutK() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <AnimatedSection>
            <div className="flex justify-center">
              <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full bg-brand-lavender flex items-center justify-center">
                <span className="text-5xl sm:text-6xl font-display font-bold text-brand-primary">K</span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div>
              <div className="inline-block bg-brand-accent/10 text-brand-accent px-3 py-1 rounded-full text-sm font-medium mb-4">
                About K
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-text mb-4">
                {`Hi, I'm K.`}
              </h2>
              <p className="text-brand-text mb-4 text-base sm:text-lg">
                {`I graduated from counselling school knowing how important it is to have a space where
                you can just be honest about the chaos of university life. I've been there - the late
                nights, the pressure, the voice in your head saying you're not enough.`}
              </p>
              <p className="text-brand-text mb-6 text-base sm:text-lg">
                {`That's why I created Just Breathe. A space where Nigerian students can talk about what's
                really going on - without judgment, without the pressure of being "fine."`}
              </p>
              <p className="text-sm text-brand-icon italic">
                <strong>Quick note:</strong>
                {` I'm a counselling graduate, not a licensed therapist. This is
                peer support, and it's designed to complement, not replace, professional mental health care.`}
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
