import { ConnectButton } from "@rainbow-me/rainbowkit";
import { Button } from "../ui/button";
import React from "react";

export default function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/40 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <div className="text-lg font-semibold text-white tracking-tight">
          ChainFlow
        </div>

        <nav className="hidden md:flex gap-8 text-sm text-white font-bold">
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#docs" className="hover:text-white">Docs</a>
        </nav>

        <div className="flex items-center gap-4 text-gray-900">
          <Button variant="outline">Github</Button>
          <ConnectButton />
        </div>

      </div>
    </header>
  );
}