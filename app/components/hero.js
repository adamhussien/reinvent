"use client";

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
export default function Hero() {
  const sectionRef = useRef(null)
  useEffect( function (){
      const el = sectionRef.current
  gsap.fromTo(
      el.querySelectorAll("h1, h2, p, button, img"),
      {opacity: 0,  y: 50},
      {
      opacity: 1,
      y: 0,
      duration: .9,
      stagger: 0.5,
      ease: "power3.out",
      scrollTrigger: {
          trigger: el,
          start: "top 80%",
          toggleActions: "play none non reve"
      }
      }
  )
  }, [])


  return (
    <section ref={sectionRef} className="flex flex-col  animate-gradient items-start p-5 gap-6 py-12
    bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-500
    
    ">
      <img src="/image/logo.png" className="object-cover w-[20rem] h-18rem] " alt="Event Logo" />

      <div className="text-center">
        <h1 className="text-xl font-bold text-white">
          DECEMBER 1 – 5, 2025 | LAS VEGAS, NV
        </h1>
        <h2 className="text-lg text-white">
          FULL CONFERENCE PASS: $2,099
        </h2>
      </div>

      <div className="flex flex-col gap-2">
        <button className="px-5 py-1 border border-pink-300 rounded-3xl text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
          register now
        </button>
        <button className="px-5 py-1 border border-pink-300 rounded-3xl text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
          log in
        </button>
      </div>
    </section>
  );
}
