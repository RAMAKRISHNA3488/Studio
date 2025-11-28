import React from 'react';
import { motion } from 'framer-motion';

// Import all premium sections
import CinematicLoader from './components/CinematicLoader';
import CinematicVideoIntro from './components/01-CinematicVideoIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BeforeAfterComparison from './components/02-BeforeAfterComparison';
import CaseStudies from './components/03-CaseStudies';
import BehindTheScenes from './components/04-BehindTheScenes';
import VirtualTour from './components/05-VirtualTour';
import ClientWall from './components/06-ClientWall';
import MoodboardSection from './components/07-MoodboardSection';
import Testimonials from './components/08-Testimonials';
import SignatureStyle from './components/09-SignatureStyle';
import Awards from './components/10-Awards';
import EquipmentShowcase from './components/11-EquipmentShowcase';
import PricingCalculator from './components/12-PricingCalculator';
import CreativeReels from './components/13-CreativeReels';
import TeamShowcase from './components/14-TeamShowcase';
import ClientJourney from './components/15-ClientJourney';
import LuxuryAddons from './components/16-LuxuryAddons';
import PortfolioIntro from './components/17-PortfolioIntro';
import Statistics from './components/18-Statistics';
import VIPMembership from './components/19-VIPMembership';
import BookingWizard from './components/20-BookingWizard';
import AlbumsShowcase from './components/21-AlbumsShowcase';
import StyleMatcher from './components/22-StyleMatcher';
import GiftCards from './components/23-GiftCards';
import VIPLounge from './components/24-VIPLounge';
import RetouchingGallery from './components/25-RetouchingGallery';
import Masterclass from './components/26-Masterclass';
import Studio3D from './components/27-Studio3D';
import ShootThemes from './components/28-ShootThemes';
import SocialProof from './components/29-SocialProof';
import Newsletter from './components/30-Newsletter';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    // Simulate loading time for cinematic entrance
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <CinematicLoader />;
  }

  return (
    <div className="overflow-x-hidden">
      {/* Optional: Cinematic Video Intro (auto-plays once) */}
      <CinematicVideoIntro />

      {/* Main Navigation */}
      <Navbar />

      {/* Hero Section with Parallax */}
      <Hero />

      {/* Section 1: Before & After Comparison */}
      <BeforeAfterComparison />

      {/* Section 2: Case Studies */}
      <CaseStudies />

      {/* Section 3: Behind The Scenes */}
      <BehindTheScenes />

      {/* Section 4: 360° Virtual Tour */}
      <VirtualTour />

      {/* Section 5: Client & Brand Wall */}
      <ClientWall />

      {/* Section 6: Interactive Moodboard */}
      <MoodboardSection />

      {/* Section 7: Luxury Testimonials */}
      <Testimonials />

      {/* Section 8: Signature Style */}
      <SignatureStyle />

      {/* Section 9: Awards & Recognition */}
      <Awards />

      {/* Section 10: Equipment Showcase */}
      <EquipmentShowcase />

      {/* Section 11: Pricing Calculator */}
      <PricingCalculator />

      {/* Section 12: Creative Reels */}
      <CreativeReels />

      {/* Section 13: Team Showcase */}
      <TeamShowcase />

      {/* Section 14: Client Journey */}
      <ClientJourney />

      {/* Section 15: Luxury Add-ons */}
      <LuxuryAddons />

      {/* Section 16: Portfolio Intro Animation */}
      <PortfolioIntro />

      {/* Section 17: Statistics */}
      <Statistics />

      {/* Section 18: VIP Membership */}
      <VIPMembership />

      {/* Section 19: Booking Wizard */}
      <BookingWizard />

      {/* Section 20: Albums Showcase */}
      <AlbumsShowcase />

      {/* Section 21: AI Style Matcher */}
      <StyleMatcher />

      {/* Section 22: Gift Cards */}
      <GiftCards />

      {/* Section 23: VIP Lounge */}
      <VIPLounge />

      {/* Section 24: Retouching Gallery */}
      <RetouchingGallery />

      {/* Section 25: Masterclass */}
      <Masterclass />

      {/* Section 26: 3D Studio Model */}
      <Studio3D />

      {/* Section 27: Shoot Themes */}
      <ShootThemes />

      {/* Section 28: Social Proof Wall */}
      <SocialProof />

      {/* Section 29: Newsletter */}
      <Newsletter />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
