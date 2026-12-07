import React from 'react';
import Hero from './Hero';
import TrustStrip from './TrustStrip';
import FeatureStories from './FeatureStories';
import HowItWorks from './HowItWorks';
import Demos from './Demos';
import Strengths from './Strengths';
import Network from './Network';
import Savings from './Savings';
import Pricing from './Pricing';
import Platform from './Platform';
import SmartFeatures from './SmartFeatures';
import Solutions from './Solutions';
import Ecosystem from './Ecosystem';
import Developers from './Developers';
import Audience from './Audience';
import Testimonials from './Testimonials';
import Regions from './Regions';
import Resources from './Resources';
import Faq from './Faq';
import FinalCta from './FinalCta';

/** PT Express homepage — one long page of sections, top to bottom. */
const HomePage = () => (
  <div className='font-display text-ink antialiased'>
    <Hero />
    <TrustStrip />
    <FeatureStories />
    <HowItWorks />
    <Demos />
    <Strengths />
    <Network />
    <Savings />
    <Pricing />
    <Platform />
    <SmartFeatures />
    <Solutions />
    <Ecosystem />
    <Developers />
    <Audience />
    <Testimonials />
    <Regions />
    <Resources />
    <Faq />
    <FinalCta />
  </div>
);

export default HomePage;
