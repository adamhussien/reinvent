"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react"; // nice icons, install with: npm i lucide-react

const navLinks = [
  { id: 1, name: "home", href: "/" },
  { id: 2, name: "learn", href: "/learn" },
 
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500 p-4">
      <div className="flex items-center justify-between">
     
        <div ><img className="w-20 h-20"  src="/image/logo.png"/></div>

     
        <ul className="hidden md:flex text-white gap-6 text-[1.2rem]">
          {navLinks.map((link) => (
            <li className="capitalize font-semibold" key={link.id}>
              <a href={link.href}>{link.name}</a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex gap-3">
          <button className="px-5 py-1 border border-pink-300 rounded-3xl text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
            register now
          </button>
          <button className="px-5 py-1 border border-pink-300 rounded-3xl text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
            log in
          </button>
        </div>

      
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

    
      {isOpen && (
        <div className="md:hidden mt-4 space-y-4 text-white">
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.id} className="capitalize font-semibold">
                <a href={link.href}>{link.name}</a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-2">
            <button className="px-5 py-1 border border-pink-300 rounded-3xl text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
              register now
            </button>
            <button className="px-5 py-1 border border-pink-300 rounded-3xl text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
              log in
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
