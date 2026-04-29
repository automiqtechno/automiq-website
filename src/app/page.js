"use client";

function DemoPage() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col justify-center items-center text-center px-6">
      
      <img src="/logo.png" className="w-40 mb-6" />

      <h1 className="text-3xl font-bold mb-4">
        Experience Smart Living
      </h1>

      <p className="text-gray-400 mb-8">
        Premium automation for modern homes & projects
      </p>

      <ul className="text-left mb-10 space-y-3 text-gray-300">
        <li>• Smart switches & lighting</li>
        <li>• Secure smart locks</li>
        <li>• App & voice control</li>
      </ul>

      <a href="https://wa.me/917020171432">
        <button className="bg-[#C8A96A] text-black px-8 py-4 rounded-xl text-lg">
          Book Demo on WhatsApp
        </button>
      </a>

    </div>
  );
}

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function AutomiqUltraPremium() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white scroll-smooth">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/logo.png" className="w-36 md:w-40" />
            <span className="text-lg md:text-xl font-semibold tracking-wide">Automiq Technologies</span>
          </div>
          <a href="https://wa.me/917020171432">
            <Button className="bg-[#C8A96A] text-black rounded-xl px-5">Book Demo</Button>
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-40 pb-28 px-6 text-center max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Smart Living. Elevated.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Designed for premium residential projects that demand seamless automation, refined aesthetics, and future-ready living experiences.
        </motion.p>
        <a href="https://wa.me/917020171432">
          <Button className="rounded-2xl px-10 py-4 text-lg bg-[#C8A96A] text-black hover:scale-105 transition">
            Schedule a Private Demo
          </Button>
        </a>
      </section>

      {/* PARALLAX IMAGE */}
      <section className="h-[500px] bg-fixed bg-center bg-cover" style={{backgroundImage: "url('/images/smart-switch.jpg')"}}></section>

      {/* EXPERIENCE */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.img 
          whileHover={{ scale: 1.05 }}
          src="/images/control-panel.jpg" 
          className="rounded-2xl shadow-2xl" 
        />
        <div>
          <h2 className="text-4xl font-semibold mb-6">Seamless Control Experience</h2>
          <p className="text-gray-400 mb-6">
            Control lighting, climate, and security effortlessly with intelligent systems designed to blend into luxury interiors.
          </p>
          <ul className="space-y-3 text-gray-300">
            <li>• App & voice integration</li>
            <li>• Scene-based automation</li>
            <li>• Secure access systems</li>
            <li>• Retrofit & modular compatibility</li>
          </ul>
        </div>
      </section>

      {/* PRODUCT CARDS WITH HOVER */}
      <section className="py-24 px-6 bg-[#111]">
        <h2 className="text-4xl text-center font-semibold mb-16">Signature Product Range</h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

          {[{
            img: "/images/smart-switch.jpg",
            title: "Glass Smart Switches",
            desc: "German & Italian design with premium finishes"
          }, {
            img: "/images/smart-lock.jpg",
            title: "Smart Locks",
            desc: "Advanced digital security systems"
          }, {
            img: "/images/control-panel.jpg",
            title: "Control Panels",
            desc: "Elegant centralized automation"
          }].map((item, i) => (
            <motion.div whileHover={{ y: -10 }} key={i}>
              <Card className="bg-black border border-gray-800 rounded-2xl overflow-hidden">
                <img src={item.img} className="h-64 w-full object-cover" />
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LUXURY SERIES */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <img src="/images/german-series.jpg" className="rounded-2xl" />
        <div>
          <h2 className="text-3xl font-semibold mb-4">German Series</h2>
          <p className="text-gray-400">Precision-crafted minimalism with advanced technology integration.</p>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#111] max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-semibold mb-4">Italian Series</h2>
          <p className="text-gray-400">Luxury aesthetics with intuitive smart interaction.</p>
        </div>
        <img src="/images/italian-series.jpg" className="rounded-2xl" />
      </section>

      {/* FINAL CTA */}
      <section className="py-24 px-6 text-center">
        <h2 className="text-4xl font-semibold mb-6">Start Your Smart Project</h2>
        <a href="https://wa.me/917020171432">
          <Button className="rounded-2xl px-10 py-4 text-lg bg-[#C8A96A] text-black hover:scale-105 transition">
            Connect on WhatsApp
          </Button>
        </a>
      </section>

      {/* FLOATING WHATSAPP */}
      <a href="https://wa.me/917020171432" className="fixed bottom-6 right-6 bg-[#25D366] text-black px-5 py-3 rounded-full shadow-lg">
        WhatsApp
      </a>

      <footer className="py-10 text-center text-gray-500 text-sm space-y-2">
  <div className="text-gray-300 font-medium">
    Automiq Technologies
  </div>

  <div>
    396, Yashwant, <br />
    Kate Wasti, Pimple Saudagar, <br />
    Pune - 411027
  </div>

  <div>
    Email us :{" "}
    <a
      href="mailto:sales@automiqtechnologies.com"
      className="text-[#C8A96A] hover:underline"
    >
      sales@automiqtechnologies.com
    </a>
  </div>

  <div className="pt-3 text-gray-600">
    © {new Date().getFullYear()} Automiq Technologies
  </div>
</footer>

    </div>
  );
}
