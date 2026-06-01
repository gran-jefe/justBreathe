'use client';

import { Heart, MessageCircle, Share2 } from 'lucide-react';
import Logo from '@/components/ui/Logo';

export default function Footer() {
  return (
    <footer className="bg-brand-text text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Logo variant="transparent" className="h-8 w-auto mb-4" />
          </div>

          <div className="md:col-span-1 flex gap-6 justify-center md:justify-start">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on Instagram"
              className="hover:text-brand-accent transition-colors"
            >
              <Heart className="w-6 h-6" />
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on TikTok"
              className="hover:text-brand-accent transition-colors"
            >
              <Share2 className="w-6 h-6" />
            </a>
            <a
              href="https://wa.me"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="hover:text-brand-accent transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="border-t border-brand-lavender/30 pt-8">
          <p className="text-center text-brand-lavender text-sm mb-4">
            Just Breathe. No Pressure.
          </p>
          <p className="text-center text-xs text-brand-lavender/70">
            Just Breathe is a peer-led wellness coaching space, not a licensed therapy service.
            <br />
            If you are in crisis, please reach out to a mental health professional or emergency services.
          </p>
          <p className="text-center text-xs text-brand-lavender/50 mt-6">
            © 2024 Just Breathe. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
