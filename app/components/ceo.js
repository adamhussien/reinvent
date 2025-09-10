"use client"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
export default function Ceo(){

   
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
        <section ref={sectionRef}  className="grid grid-cols-1 p-[1rem] mx-auto gap-2.5 m-[1.2rem]  md:grid-cols-2 place-items-center">
            <div><img src="/image/ceo.jpg"/></div>
            <div className="text-white  flex flex-col gap-[2rem]">
                <p  className="uppercase text-blue-400">CEO keynote with Matt Garman
</p>
                <h1 className="text-[1.2rem] md:text-[2.8rem]">Hear CEO Matt Garman share how AWS is shaping the future of cloud tech</h1>
                <p className="font-semibold ">Matt Garman joined Amazon in 2006 and is currently the CEO of Amazon Web Services (AWS). Matt sits on Amazon’s executive senior leadership team, known as the S-Team. He has held several leadership positions in AWS during his time at Amazon. Matt previously served as Senior Vice President of the Sales, Marketing, and Global Services organization in AWS as well as Vice President of the Amazon EC2 and Compute Services businesses for AWS for over 10 years. He started at Amazon when AWS first launched in 2006 and served as one of the first Product Managers, helping to launch the initial set of AWS services. Prior to Amazon, Matt spent time in product management roles at early-stage Internet startups.</p>

            </div>
        </section>
    )
}

