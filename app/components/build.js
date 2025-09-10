"use client"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
export default function Build(){

   
  const sectionRef = useRef(null)
  useEffect( function (){
      const el = sectionRef.current
  gsap.fromTo(
      el.querySelectorAll("h1, p, button, div"),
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
        <section ref={sectionRef}  className="grid grid-cols-1 p-[1rem] mx-auto gap-2.5 m-[1.2rem] w-[80%] md:grid-cols-2 place-items-center">
            <div><img src="/image/build.png"/></div>
            <div className="text-white  flex flex-col gap-[2rem]">
                <p  className="uppercase text-blue-400">Hands-on learning</p>
                <h1 className="text-[2.8rem]">Build the skills you need to stay ahead</h1>
                <p className="font-semibold ">Get direct access to the technical wisdom that lives beyond the documentation. You’ll learn advanced implementation techniques and edge-case solutions during a variety of hands-on technical sessions, bootcamps, and code-level deep dives that cover a wide range of important cloud topics and experience levels.</p>
                <p className="uppercase text-blue-400">Browse the catalog
</p>
            </div>
        </section>
    )
}



