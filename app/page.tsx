"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    // Intro animations
    gsap.from(".headline", {
      opacity: 0,
      y: 60,
      duration: 1.2,
      ease: "power4.out",
    });

    gsap.from(".stat", {
      opacity: 0,
      y: 30,
      stagger: 0.25,
      delay: 0.4,
      duration: 0.9,
      ease: "power3.out",
    });

    // ===== Headline fade + move on scroll =====
  gsap.to(".headline", {
    y: -120,
    opacity: 0,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "center top",
      scrub: true,
    },
  });

  // ===== Stats fade on scroll =====
  gsap.to(".stat", {
    opacity: 0,
    y: -40,
    stagger: 0.1,
    scrollTrigger: {
      trigger: ".hero",
      start: "top+=100 top",
      end: "center top",
      scrub: true,
    },
  });

    // Scroll-driven animation
    gsap.to(".visual", {
      y: -260,
      x: 80,
      scale: 1.18,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });
  }, []);

  return (
    <>
      <section className="hero min-h-screen bg-black text-white flex flex-col items-center justify-center relative overflow-hidden">
        <h1 className="headline text-5xl tracking-widest mb-10">
          W E L C O M E&nbsp; I T Z&nbsp; F I Z Z
        </h1>

        <div className="flex gap-16 mb-20">
          <div className="stat text-center">
            <p className="text-3xl font-bold">98%</p>
            <p>Satisfaction</p>
          </div>
          <div className="stat text-center">
            <p className="text-3xl font-bold">120K+</p>
            <p>Users</p>
          </div>
          <div className="stat text-center">
            <p className="text-3xl font-bold">24/7</p>
            <p>Support</p>
          </div>
        </div>
        <img src="/car.png" alt="Car" className="visual w-[520px] absolute bottom-10"/> 
        
      </section>

      <section className="h-[200vh] bg-neutral-900"></section>
    </>
  );
}