"use client"

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"

gsap.registerPlugin(ScrollTrigger)




export default function Explore(){
    const sectionRef = useRef(null)
useEffect( function (){
    const el = sectionRef.current
gsap.fromTo(
    el.querySelectorAll("h1, p, button"),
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
<section ref={sectionRef} className="flex justify-center items-center">

    <div className="text-white grid grid-cols-1 md:grid-cols-2 p-6 place-items-center m-auto ">
        <div>
            <h1 className="text-[2.8rem] font-semibold">Event catalog now available</h1>
            <p className="text-[1.1rem]">Browse a wide range of technical sessions, from foundational education on AWS core services to expert-level deep dives into experimental research and theory. Save your favorites now and remember to check back later as more sessions are added regularly.</p>
        </div>
        <div>
        <button className="px-5 py-1 border border-pink-300 rounded-3xl text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
           explore the catalog
          </button>    
        </div>
    </div>
</section>
    )
}


