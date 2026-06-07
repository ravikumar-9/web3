import Navbar from "../components/layout/Navbar";
import Hero from "../components/landing/hero";
import Features from "../components/landing/features";
import Footer from "../components/landing/footer";
import React from "react";

export default function LandingPage() {
  return (
    <div className="bg-black text-white">
      <Navbar />
      <Hero />
      <Features />
      <Footer />
    </div>
  );
}