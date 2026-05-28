"use client";
import { useEffect } from "react";
import Lenis from "lenis";

import CustomCursor from "@/components/layout/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import ScrollProgress from "@/components/layout/ScrollProgress";

import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Research from "@/components/sections/Research";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Certificates from "@/components/sections/Certificates";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />

        {/* Divider */}
        <div className="section-divider mx-6 md:mx-16" />

        <About />

        <div className="section-divider mx-6 md:mx-16" />

        <Projects />

        <div className="section-divider mx-6 md:mx-16" />

        <Research />

        <div className="section-divider mx-6 md:mx-16" />

        <Skills />

        <div className="section-divider mx-6 md:mx-16" />

        <Experience />

        <div className="section-divider mx-6 md:mx-16" />

        <Certificates />

        <div className="section-divider mx-6 md:mx-16" />

        <Contact />
      </main>

      <Footer />
    </>
  );
}
