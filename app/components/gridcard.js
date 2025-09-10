"use client"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
const Cards = [
{
id:1,
img: "/image/grid.png",
title: "Get connected in the Expo",
text: "Solve challenges with AWS Partners and experts, demo industry-defining tools and innovations, and see first-hand how AWS turns dreams into reality.",
Btn: "learn more"
},
{
    id:2,
    img: "/image/grid2.png",
    title: "Find the guidance you need",
    text: "From breakout and builders’ sessions to chalk talks and workshops, re:Invent offers a variety of learning formats and levels so you can expand your knowledge at your own pace.",
    Btn: "learn more"
    },
    {
        id:3,
        img: "/image/grid3.png",
        title: "Go deeper with AWS Certification",
        text: "Join expert-led study sessions and bootcamps to prepare for your AWS Certification exam, or get AWS Certified before re:Invent to access special perks during the conference.",
        Btn: "learn more"
        },   
]

export default function Grid(){

   
    const sectionRef = useRef(null)
    useEffect( function (){
        const el = sectionRef.current
    gsap.fromTo(
        el.querySelectorAll(" h1, li"),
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


    <section ref={sectionRef}>
   <h1  className="text-3xl text-white">Come learn and build with us</h1>
        <ul className="grid grid-cols-1 md:grid-cols-3 place-items-center gap-5 m-7 p-7 text-white mx-auto">
            {Cards.map((card) => (
                <li  className="border-2 border-violet-700" id={card.id}>
                <img src={card.img} />
                <h3  className="p-[1.2rem] text-[1.4rem] font-semibold">{card.title}</h3>
                <p  className="p-[1.2rem] ">{card.text}</p>
                <button className="p-[1.2rem] text-blue-400">{card.Btn}</button>
                </li>
            ))}
        </ul>
    </section>
)

}




