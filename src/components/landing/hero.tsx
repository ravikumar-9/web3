import React from "react";
import { Button } from "../ui/button";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-white">

      {/* glow background */}
      <div className="absolute -top-40 h-125 w-125 rounded-full bg-purple-600 opacity-30 blur-[140px]" />
      <div className="absolute top-40 right-0 h-100 w-100 rounded-full bg-blue-500 opacity-20 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
          The Future of  
          <span className="bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            {" "}Web3 Applications
          </span>
        </h1>

        <p className="mt-6 text-lg text-gray-400">
          Connect your wallet, interact with smart contracts, and build
          decentralized applications with modern Web3 tooling.
        </p>

        <div className="mt-10 flex justify-center gap-4 text-gray-900">
          <Button size="lg">Launch App</Button>
          <Button size="lg" variant="outline">
            View Documentation
          </Button>
        </div>

      </div>
    </section>
  );
}