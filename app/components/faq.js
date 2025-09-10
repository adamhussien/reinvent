"use client";

import { useState } from "react";

const accordionData = [
  {
    title: "Why should I attend AWS re:Invent?",
    text: "AWS re:Invent brings together cloud pioneers from across the globe—fostering collaborative innovation through peer-to-peer learning, expert-led discussions, and invaluable networking opportunities that catalyze cloud innovation.\n\nAttending in person means you get direct, one-on-one access to the experts who create the products and services you use every day as well as access to AWS Partners and AWS customers who are developing innovative solutions and are facing—or have successfully overcome—the same challenges you are. You’ll also make new connections with peers during and in between learning sessions or in hallway conversations, leading to invaluable relationships that last well beyond the event."
  },
  {
    title: "What are the top reasons to attend AWS re:Invent?",
    text: "AWS re:Invent provides hands-on opportunities to explore and demo the very latest innovations, resulting in immediate value you can take back to your organization. Plus you'll make connections that last a lifetime.\n\n- Immersive learning opportunities across more than 1,000 technical sessions, covering a range of experience levels, formats, and topics, from an intro to AWS core services to 500-level sessions on emerging technologies like generative AI.\n- Expert-driven insights about how to use cutting-edge AWS services to drive innovation.\n- Direct access to trusted AWS Partners in the Expo who can help you scale your efforts, as well as one-on-one access to AWS experts.\n- Direct access to top AWS customers from virtually every industry. Past customer speakers have included leaders from companies like Anthropic, JPMorganChase, PagerDuty, Rocket Companies, Splunk, and more.\n- Networking opportunities, social events, and fun community activities like re:Play that help you make lasting connections with cloud innovators from across the globe."
  },
  {
    title: "What is AWS re:Invent?",
    text: "AWS re:Invent is our biggest, boldest, most comprehensive event of the year, where the global cloud community unites to build the future. During a week of groundbreaking keynote announcements, hands-on technical sessions, and interactive learning opportunities, cloud pioneers and innovators build revolutionary solutions that change the world, from cloud migration to generative AI.\n\nCustomized learning paths and formats are available to fit every attendee’s needs and skill level, from new developers to seasoned experts. With direct access to experienced AWS architects, leaders, and partners, attendees get the support they need to pursue their most ambitious goals and professional milestones. Plus fun, memorable activities like re:Play, the most legendary networking party in tech, foster community spirit and help forge invaluable, lifelong industry connections. Stay tuned for updates on headlining talent for re:Play closer to the event."
  },
  {
    title: "Who is AWS re:Invent for?",
    text: "No matter your knowledge or experience level, there’s something at re:Invent for you. Whether you’re looking to accelerate your organization’s cloud journey, hear the latest innovations in AWS technology, or advance your career with cloud computing skills, you’ll leave re:Invent ready to dream bigger and achieve more.\n\nVisit our 2024 video on-demand page to explore last year’s sessions."
  },
  {
    title: "When and where is AWS re:Invent 2025?",
    text: "Dec 1–5, 2025, at various venues on the Strip in Las Vegas, Nevada."
  }
];

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="text-white bg-gradient-to-br from-[#0C2D57] via-[#15396B] to-[#1E4680] py-6">
      <div className=" mx-auto p-2 grid grid-cols-1 md:grid-cols-2">
        <h1 className="text-3xl font-bold mb-6">
          Answers to commonly asked questions
        </h1>
        <div>
        {accordionData.map((accord, index) => (
          <div
            key={index}
            className="mb-3 overflow-hidden"
          >
            <button
              onClick={() => toggleAccordion(index)}
              className="w-full flex justify-between items-center p-4 text-left font-semibold text-lg bg-[#0C2D57] hover:bg-[#0c2c57c3] transition"
            >
              {accord.title}
              <span>{openIndex === index ? "−" : "+"}</span>
            </button>
            {openIndex === index && (
              <div className="p-4 whitespace-pre-line  text-white">
                {accord.text}
              </div>
            )}
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}

