import { Navbar } from '@/components/ui/Navbar';
import { Footer } from '@/components/ui/Footer';
import { Hero } from '@/components/sections/Hero';
import { Trust } from '@/components/sections/Trust';
import { Categories } from '@/components/sections/Categories';
import { Showcase } from '@/components/sections/Showcase';
import { Process } from '@/components/sections/Process';
import { PrivateLabel } from '@/components/sections/PrivateLabel';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Gallery } from '@/components/sections/Gallery';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import Script from 'next/script';

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Manufacturer",
    "name": "Just More Beauty",
    "image": "https://justmorebeauty.in/logo.png",
    "url": "https://justmorebeauty.in",
    "telephone": "+917218843739",
    "email": "justmorebeauty.in@gmail.com",
    "description": "Premium cosmetic and salon product manufacturer. We specialize in bulk orders, private label solutions, and high-quality formulations.",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "IN"
    }
  };

  return (
    <main>
      <Script
        id="schema-org"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <Hero />
      <Trust />
      <Categories />
      <Showcase />
      <Process />
      <PrivateLabel />
      <WhyChooseUs />
      <Gallery />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
