'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Download, BookOpen, Zap } from 'lucide-react';
import Button from '@/components/ui/Button';
import { WHATSAPP_URL } from '@/lib/config';

const resources = [
  {
    id: 'anxiety-toolkit',
    title: 'Student Anxiety Toolkit',
    description: 'Practical grounding techniques and journaling prompts designed to help you manage anxiety in high-pressure situations.',
    icon: BookOpen,
    type: 'Free',
    cta: 'Download Now',
  },
  {
    id: 'noise-cancellation',
    title: 'Noise Cancellation Manual',
    description: 'A comprehensive guide to creating calm spaces and managing sensory overload through effective environmental design.',
    icon: Zap,
    type: 'Free',
    cta: 'Download Now',
  },
  {
    id: 'energy-map',
    title: 'Energy Map',
    description: 'Track and understand your energy patterns throughout the day to optimize your productivity and well-being.',
    icon: Download,
    type: 'Free',
    cta: 'Download Now',
  },
];

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-b from-brand-bg to-white pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-display font-bold text-brand-text mb-4">
              Resources
            </h1>
            <p className="text-lg text-brand-text/70 max-w-2xl mx-auto">
              Access our collection of free and premium resources to support your wellness journey.
            </p>
          </div>

          {/* Resources Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {resources.map((resource) => {
              const Icon = resource.icon;
              return (
                <div
                  key={resource.id}
                  className="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow border border-brand-lavender/20 p-8"
                >
                  <div className="flex items-start justify-between mb-4">
                    <Icon className="w-10 h-10 text-brand-accent flex-shrink-0" />
                    <span className="text-xs font-semibold text-brand-accent bg-brand-lavender px-3 py-1 rounded-full">
                      {resource.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-brand-text mb-3">{resource.title}</h3>
                  <p className="text-brand-text/70 mb-6">{resource.description}</p>
                  <button className="w-full px-4 py-2 rounded-lg bg-brand-accent text-white font-medium hover:bg-brand-accent/90 transition-colors">
                    {resource.cta}
                  </button>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="bg-brand-lavender rounded-2xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl font-bold text-brand-text mb-4">
              Want personalized support?
            </h2>
            <p className="text-brand-text/70 mb-8 max-w-xl mx-auto">
              These resources are a great starting point, but everyone's journey is unique. Let's talk about what you specifically need.
            </p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Button className="inline-block">Book a Session</Button>
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
