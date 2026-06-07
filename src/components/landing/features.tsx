import React from "react";
import { Card, CardHeader, CardTitle, CardDescription } from "../ui/card";

const features = [
  {
    title: "Wallet Integration",
    desc: "Connect MetaMask and other wallets seamlessly with RainbowKit."
  },
  {
    title: "Smart Contract Calls",
    desc: "Read and write blockchain data with Wagmi and Viem."
  },
  {
    title: "Modern UI",
    desc: "Clean design powered by TailwindCSS and shadcn components."
  },
  {
    title: "Type Safe Web3",
    desc: "End-to-end TypeScript support for reliable dApp development."
  }
];

export default function Features() {
  return (
    <section id="features" className="bg-black py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">

        <h2 className="text-center text-4xl font-bold">
          Everything you need for Web3
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

          {features.map((f, i) => (
            <Card
              key={i}
              className="border-white/10 bg-white/5 backdrop-blur hover:bg-white/10 transition"
            >
              <CardHeader>
                <CardTitle>{f.title}</CardTitle>
                <CardDescription className="text-gray-400">
                  {f.desc}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}

        </div>
      </div>
    </section>
  );
}