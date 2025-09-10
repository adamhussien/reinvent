import React from "react";

export default function Footer() {
  const sections = [
    {
      title: "Learn about AWS",
      links: [
        "What is AWS?",
        "AWS blog",
        "AWS Merch Store",
        "Resources",
      ],
    },
    {
      title: "Help",
      links: [
        "FAQs",
        "Plan your trip",
        "Justify your trip",
        "Sponsors",
        "Sustainability",
        "Help",
      ],
    },
    {
      title: "Support",
      links: [
        "Contact us",
        "Accessibility services",
        "Code of conduct",
        "Terms & conditions",
      ],
    },
  ];

  return (
    <footer className="
    ">
<div  className="flex-col text-white md:flex md:flex-row justify-between items-center">
<div className="">

<div style={{ margin: "1rem", maxWidth: "240px" }} className="bg">
  <label htmlFor="footer-email" >
  *Business Email Address:
  </label>
  <input
    type="email"
    id="footer-email"
    aria-label="Enter your email to subscribe"
    placeholder="Your email"
   className="border rounded-3xl m-2.5 py-2 px-6 bg-white text-black"
  />
<label htmlFor="footer-email" >
  *Business Email Address:
  </label>
  <input
    type="email"
    id="footer-email"
    aria-label="Enter your email to subscribe"
    placeholder="Your email"
   className="border rounded-3xl m-2.5 py-2 px-6 bg-white text-black"
  />


  <button
    type="submit"
    style={{
      marginTop: "0.5rem",
      width: "100%",
      padding: "0.5rem",
      background: "#0073bb",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
    }}
  >
    Subscribe
  </button>
</div>
</div>
<div>

</div>
<div  className="flex justify-between items-center">
{sections.map((section) => (
  <div key={section.title} style={{ margin: "1rem" }} >
    <h4>{section.title}</h4>
    <ul style={{ listStyle: "none", paddingLeft: 0 }} className="">
      {section.links.map((label) => (
        <li key={label}>
          <a href="#" className="no-underline  text-[1.2rem] font-semibold">
            {label}
          </a>
        </li>
      ))}
    </ul>
  </div>
))}
</div>

</div>
        
     






      <div style={{ textAlign: "center", marginTop: "2rem", fontSize: "0.875rem", color: "white" }}>
        © {new Date().getFullYear()} Amazon Web Services, Inc. or its affiliates. All rights reserved.
      </div>
    </footer>
  );
}



