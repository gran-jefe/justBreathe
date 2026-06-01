import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import ProblemCards from '@/components/sections/ProblemCards';
import AboutK from '@/components/sections/AboutK';
import WhatIOffer from '@/components/sections/WhatIOffer';
import HowItWorks from '@/components/sections/HowItWorks';
import Testimonials from '@/components/sections/Testimonials';
import ResourceCTA from '@/components/sections/ResourceCTA';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <ProblemCards />
      <AboutK />
      <WhatIOffer />
      <HowItWorks />
      <Testimonials />
      <ResourceCTA />
      <Footer />
    </>
  );
}
