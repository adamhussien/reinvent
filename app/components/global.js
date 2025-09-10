"use client";

import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

const Cards = [
  {
    img: "/image/card.png",
    title: "Be part of tech history",
    text: "Get inspired during live keynotes where AWS CEO Matt Garman and senior executives announce the products and services marking new milestones in cloud technology.",
    button: "learn more",
  },
  {
    img: "/image/card2.png",
    title: "Get candid insights and advice",
    text: "Access the technical wisdom of global cloud innovators, including the AWS experts who create the products you use every day...",
    button: "explore topics",
  },
  {
    img: "/image/card3.png",
    title: "Make unforgettable memories",
    text: "Build lasting relationships with peers and industry leaders alike. Connect through informal gatherings...",
    button: "discover activities",
  },
];

export default function Cloud() {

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
    <section ref={sectionRef} className="text-white py-16 px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
       
        <div>
          <h2 className="text-3xl md:text-4xl font-bold">
            Get the most from your re:Invent
          </h2>
          <p className="mt-4 text-gray-300 max-w-lg">
            Every re:Invent marks a milestone of innovation. Join us in Las
            Vegas as cloud pioneers gather from across the globe for the latest
            AWS innovations, peer-to-peer learning, expert-led discussions, and
            invaluable networking opportunities.
          </p>

        
        </div>

       
        <div>
        

          <Swiper
            modules={[Navigation]}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
            }}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 1 },
              1024: { slidesPerView: 2 },
            }}
            className="flex flex-col"
          >

<div className="flex gap-4 mt-6">
            <button className="swiper-button-prev bg-gray-700 px-4 py-2 rounded">
              ←
            </button>
            <button className="swiper-button-next bg-gray-700 px-4 py-2 rounded">
              →
            </button>
          </div>
 <div>
 </div>
            {Cards.map((card, i) => (
              <SwiperSlide key={i}>
                <div className="bg-gray-900 p-6 rounded-lg h-full flex flex-col">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="mb-4 rounded"
                  />
                  <h3 className="text-xl font-bold">{card.title}</h3>
                  <p className="mt-2 text-gray-300">{card.text}</p>
                  <button className="mt-auto px-4 py-2 border border-pink-300 rounded-2xl hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 transition">
                    {card.button}
                  </button>
                </div>
              </SwiperSlide>
            ))}
  
          </Swiper>
        </div>
      </div>
    </section>
  );
}

