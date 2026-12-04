/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AboutAndEducation } from "./components/AboutAndEducation";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";

export default function App() {
  return (
    <div className="min-h-screen bg-[#060B18] text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <AboutAndEducation />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
