'use client';

import { useState } from 'react';
import Button from '@/components/ui/Button';
import { CheckCircle } from 'lucide-react';

export default function ResourceCTA() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // For now, just show success state after 1s
      // Once Mailchimp action is configured, replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitted(true);
      setEmail('');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-brand-lavender">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-brand-text mb-4">
          Not ready to book?
        </h2>
        <p className="text-base sm:text-lg text-brand-text mb-8">
          Download the free Student Anxiety Toolkit — practical grounding techniques and journaling
          prompts made for you.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="your email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg border border-brand-text/30 focus:outline-none focus:border-brand-accent bg-white"
            />
            <Button disabled={loading} className="w-full sm:w-auto">
              {loading ? 'Sending...' : 'Send me the toolkit'}
            </Button>
          </form>
        ) : (
          <div className="bg-white rounded-lg p-6 sm:p-8 flex flex-col items-center">
            <CheckCircle className="w-12 h-12 text-brand-accent mb-4" />
            <p className="text-lg font-medium text-brand-text mb-2">
              Toolkit coming your way!
            </p>
            <p className="text-brand-icon">Check your email (and spam folder, just in case).</p>
          </div>
        )}
      </div>
    </section>
  );
}
