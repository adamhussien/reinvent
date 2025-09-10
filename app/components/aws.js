"use client"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
const Cards = [
    {
    id:1,
    img: "image/aws.jpg",
    title: "Monday Night Live with Dave Brown",
    sub: "VP, Compute and Machine Learning Services, AWS",
    subtwo: "Mon, Dec 1 | 7:30 PM – 9:00 PM",
    text: "Dave Brown leads the development and operation of foundational AWS services including Amazon EC2, AWS Lambda, Amazon Bedrock, and Amazon SageMaker. These services have become the backbone of cloud computing, serving millions of customers, including Amazon's own global operations. Dave joined AWS in 2007 and has been instrumental in shaping the cloud computing landscape. Beginning as a Software Development Engineer in Cape Town, he played a pivotal role in the early development of Amazon EC2. Since relocating to Seattle in 2012, the services under his leadership have grown to include core AWS offerings across compute and machine learning. A computer scientist by training, Dave began his career as a Software Developer in the financial industry. He holds a Computer Science & Economics degree from the Nelson Mandela University in Port Elizabeth, South Africa."

    },

        {
        id:2,
        img: "/image/aws2.png",
        title: "Keynote with Dr. Swami Sivasubramanian",
        sub: "VP, Agentic AI, AWS",
        subtwo: "Weds, Dec 3 | 8:30 AM – 10:30 AM",
        text: "Dr. Swami Sivasubramanian is Vice President for Agentic AI at Amazon Web Services (AWS). At AWS, Swami has led the development and growth of leading AI services like Amazon DynamoDB, Amazon SageMaker, Amazon Bedrock, and Amazon Q. His team’s mission is to provide the scale, flexibility, and value that customers and partners require to innovate using agentic AI with confidence and build agents that are not just powerful and efficient, but also trustworthy and responsible. Swami also served from May 2022 through May 2025 as a member of the National Artificial Intelligence Advisory Committee, which was tasked with advising the President of the United States and the National AI Initiative Office on topics related to the National AI Initiative."
    
        },

        {
            id:3,
            img: "/image/aws3.jpg",
            title: "Keynote with Dr. Ruba Borno",
            sub: "VP, Global Specialists and Partners, AWS",
            subtwo: "Weds, Dec 3 | 3:00 PM – 4:30 PM",
            text: "Ruba leads the AWS Partner Organization (APO), a global team responsible for recruiting, enabling, buying, and selling with more than 100,000 companies in more than 150 countries within the AWS Partner Network (APN). She’s also responsible for AWS Marketplace and AWS Data Exchange, helping customers move quickly and responsibly to the cloud by making it easy to find, subscribe, and govern third-party software, data, and professional services. Prior to joining AWS, Ruba held several leadership positions over the course of her six-year tenure with Cisco. She is a member of The Forum of Young Global Leaders and also served on the Board of Directors at Experian. Ruba holds a PhD and a Master of Science in Electrical Engineering from the University of Michigan.."
        
            },
            {
                id:4,
                img: "/image/aws4.png",
                title: "Keynote with Dr. Werner Vogels and Peter DeSantis",
                sub: "Thurs, Dec 4 | 8:30 AM – 10:30 AM",
                subtwo: "CTO, Amazon.com",
                text: "As one of the forces behind Amazon's approach to cloud computing, Werner is passionate about helping young businesses reach global scale and transforming enterprises into fast-moving digital organizations. Werner joined Amazon in 2004 from Cornell University, where he was a distributed systems researcher. He’s also held technology leadership positions in companies that handle the transition of academic technology into industry. Werner holds a PhD from the Vrije Universiteit in Amsterdam and has authored many articles on distributed systems technologies for enterprise computing. On his blog, All Things Distributed, Werner shares thought leadership content on a range of topics, including his annual technology predictions."
            
                },

      
]
export default  function Leaders(){

    const sectionRef = useRef(null)
    useEffect( function (){
        const el = sectionRef.current
    gsap.fromTo(
        el.querySelectorAll("h1, li"),
        {opacity: 0,  y: 50},
        {
        opacity: 1,
        y: 0,
        duration: 1,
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



    <section ref={sectionRef} className=" text-white ">
        <h1 className="text-center capitalize text-[1.2rem font-bold md:text-[3rem]">Witness the latest announcements from AWS leaders</h1>


       
        <ul  className="grid grid-cols-1 md:grid-cols-2 place-items-center gap-6 w-full max-w-6xl mx-auto">
            {Cards.map((card =>(
            <li id="card.id" className="border border-pink-400">
             <img src={card.img} />
             <div className="flex gap-3.5 flex-col items-center justify-center">
             <h3 className="font-semibold p-1.5  md:text-[1.7rem]">{card.title}</h3>
             <p className="uppercase">{card.title}</p>
             <p className="uppercase">{card.sub}</p>
             <p >{card.subtwo}</p>
             <p className="p-5">{card.text}</p> 
             </div>
            </li>
            )))}
        </ul>
        
    </section>
)
}