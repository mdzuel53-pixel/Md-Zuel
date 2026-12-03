/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const [selectedInquiryTopic, setSelectedInquiryTopic] = useState('');

  const scrollToContact = (topic?: string) => {
    if (topic) {
      setSelectedInquiryTopic(topic);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onHireClick={() => scrollToContact()} />
      <main className="flex-1">
        <HeroSection onContactClick={() => scrollToContact()} />
        <ServicesSection onSelectService={(serviceTitle) => scrollToContact(serviceTitle)} />
        <PortfolioSection onRequestSimilar={(topic) => scrollToContact(topic)} />
        <CredentialsSection />
        <ContactSection preselectedTopic={selectedInquiryTopic} />
      </main>
      <Footer />
    </div>
  );
}
