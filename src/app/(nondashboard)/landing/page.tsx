import React from "react";
import { HeroSection } from "./hero-section";
import { FeaturesSection } from "./features-section";
import { DiscoverSection } from "./discover-section";
import { CallToAction } from "./call-to-action-section";
import { FooterSection } from "./footer-section";

const Landing = () => {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <DiscoverSection />
      <CallToAction />
      <FooterSection />
    </div>
  );
};

export default Landing;
