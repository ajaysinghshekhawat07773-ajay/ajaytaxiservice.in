/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Fleet from "./components/Fleet";
import TaxiRates from "./components/TaxiRates";
import Locations from "./components/Locations";
import Contact from "./components/Contactus";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

export default function App() {
  return (
    <div className="min-h-screen bg-[#F5F7FA] font-sans antialiased text-[#2E2E2E]">
      <Header />
      <main id="home">
        <Hero />
        <About />
        <Services />
        <Fleet />
        <TaxiRates />
        <Locations />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
