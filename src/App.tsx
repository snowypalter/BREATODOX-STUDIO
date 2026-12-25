/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ContactSection } from './components/ContactSection';
import { EthosSection } from './components/EthosSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProcessSection } from './components/ProcessSection';
import { SelectedWork } from './components/SelectedWork';
import { SkillsToolsSection } from './components/SkillsToolsSection';
import { SocialIdentitySection } from './components/SocialIdentitySection';
import { TrustStrip } from './components/TrustStrip';
import { PackageId, ProjectCaseStudy } from './data/studioData';

export default function App() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectCaseStudy | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<PackageId>('48h-landing');

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPackage = (packageId: PackageId) => {
    setSelectedPackage(packageId);
    scrollToContact();
  };

  const handleBookSimilar = (packageId: PackageId) => {
    setActiveCaseStudy(null);
    setSelectedPackage(packageId);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#F0EFEA] dark:bg-[#0C0C10] text-[#121118] dark:text-[#F0EFEA] transition-colors">
      <Navbar />

      <main>
        <Hero />
        <TrustStrip />
        <SelectedWork onSelectCaseStudy={setActiveCaseStudy} />
        <SocialIdentitySection />
        <SkillsToolsSection />
        <EthosSection />
        <PricingSection
          selectedPackage={selectedPackage}
          onSelectPackage={handleSelectPackage}
        />
        <ProcessSection />
        <FaqSection />
        <ContactSection
          selectedPackage={selectedPackage}
          onChangePackage={setSelectedPackage}
        />
      </main>

      <Footer />

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onBookSimilar={handleBookSimilar}
      />
    </div>
  );
}
