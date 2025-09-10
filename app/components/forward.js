"use client"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
export default function Forward(){

   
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
          
            <div className="text-white  flex flex-col gap-[2rem]">
                <p  className="uppercase text-blue-400">Professional focus</p>
                <h1 className="text-[2.8rem]">Find your path forward</h1>
            

            </div>
            <div><img src="/image/ytgirl.jpg"/></div>

        </section>
    ) }