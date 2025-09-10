"use client"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
export default function Future(){
    const sectionRef = useRef(null)
    useEffect( function (){
        const el = sectionRef.current
    gsap.fromTo(
        el.querySelectorAll("h1, p, button, div, li"),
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

return(
    <section ref={sectionRef}  className="text-white w-[80%] justify-center gap-[1.12rem] items-center mx-auto my-auto flex-col md:flex md:flex-row"
    >
        <div className=" flex flex-col gap-2 ">
        <h1  className="text-[2rem] font-semibold">First to meet the future</h1>
        <p className="md:text-[1.2rem] text-[1.1rem] font-light ">
        Join us at the forefront of cloud technology as the most senior AWS leaders and customers share new services, demos, technical deep dives, behind-the-scenes insights, and stories about how AWS is reinventing what’s possible. Stay tuned for updates as we finalize our 2025 keynote speaker lineup in the coming months.
        </p>
        </div>
        <button className="px-5 py-1 border border-pink-300 rounded-3xl text-white hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
              register now
            </button>
    </section>
)
}





