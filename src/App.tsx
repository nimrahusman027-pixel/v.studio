import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { DemoModal } from './components/DemoModal';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { GetStartedSection } from './components/GetStartedSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<string>('Pro');
  const [demoOpen, setDemoOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#090D16] text-[#F1F5F9]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[80] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#6366F1] focus:text-white focus:text-sm focus:font-medium"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection onOpenDemo={() => setDemoOpen(true)} />
        <FeaturesSection />
        <PricingSection onSelectPlan={setSelectedPlan} />
        <AboutSection />
        <GetStartedSection selectedPlan={selectedPlan} onPlanChange={setSelectedPlan} />
      </main>

      <Footer />

      <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
    </div>
  );
}
