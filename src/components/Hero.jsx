import React from "react";
import { PROFILE } from "../data/content.js";

function Hero() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-20 lg:py-32 diagonal-separator">
      <div className="absolute inset-0 halftone-bg"></div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl">
              <span className="block">Hello, I'm</span>
              <span className="block text-accent">Jaroenchart Saejang</span>
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-3xl">
              Welcome to my digital realm. I'm a passionate developer who
              believes in creating experiences that not only function flawlessly
              but also captivate and inspire. Every line of code is crafted with
              precision, every design element chosen with purpose.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={scrollToContact}
                className="btn-primary focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                Contact Me
              </button>
              <a
                href= ".\public\JAROENCHART SAEJANG_CV.pdf"
                target="_blank"
                rel="noreferrer noopener"
                className="btn-secondary inline-block text-center focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              >
                View CV
              </a>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end">
            <div className="persona-frame">
              <img
                src= ".\public\Profile.jpg"
                alt={`$Jaroenchart Saejang profile`}
                className="w-64 h-64 md:w-80 md:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
