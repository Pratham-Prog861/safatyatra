/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./components/sections/Hero";
import { HowItWorks } from "./components/sections/HowItWorks";
import { BookingWidget } from "./components/sections/BookingWidget";
import { Features } from "./components/sections/Features";
import { Testimonials } from "./components/sections/Testimonials";

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Navbar />
      <main className="noise-overlay">
        <Hero />
        <HowItWorks />
        <BookingWidget />
        <Features />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
