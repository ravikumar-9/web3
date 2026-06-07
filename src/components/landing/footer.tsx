import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-8 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} ChainFlow. Built with React, Wagmi and Viem.
    </footer>
  );
}