import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StackStrip } from './components/StackStrip';
import { WorkShowcase } from './components/WorkShowcase';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import ClickSpark from './components/reactbits/ClickSpark';
import { PRICING_TIERS, type CurrencyCode } from './data/agency';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return true;
    return document.documentElement.classList.contains('dark');
  });
  const [currency, setCurrency] = useState<CurrencyCode>('MYR');
  const [selectedPackage, setSelectedPackage] = useState<string>(
    PRICING_TIERS[1].id
  );
  const [prefillNote, setPrefillNote] = useState<string>('');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    localStorage.setItem('framehouse-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const handleChoosePackage = (packageId: string) => {
    setSelectedPackage(packageId);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <ClickSpark
        sparkColor={
          isDark
            ? ['#3b82f6', '#38bdf8', '#93c5fd']
            : ['#1d4ed8', '#2563eb', '#60a5fa']
        }
        sparkSize={10}
        sparkRadius={18}
        sparkCount={8}
        duration={380}
        shape="streak"
      >
        <div className="min-h-[100dvh] bg-canvas text-ink">
          <Navbar
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
          />
          <main>
            <Hero isDark={isDark} />
            <StackStrip isDark={isDark} />
            <WorkShowcase
              isDark={isDark}
              onSelectProjectContext={setPrefillNote}
            />
            <CapabilitiesBento isDark={isDark} />
            <ProcessSection />
            <PricingSection
              isDark={isDark}
              currency={currency}
              onCurrencyChange={setCurrency}
              onChoosePackage={handleChoosePackage}
            />
            <FaqSection />
            <ContactSection
              isDark={isDark}
              selectedPackage={selectedPackage}
              prefillNote={prefillNote}
            />
          </main>
          <Footer />
        </div>
      </ClickSpark>
    </MotionConfig>
  );
}
export default App;
