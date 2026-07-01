"use client";

import Image from "next/image";
import ImageLoop from "@/components/ui/image-loop";
import HoverButton from "@/components/ui/hoverButton";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";

export default function HeroSection() {
  const router = useRouter();
  const [hovered, setHovered] = useState(false);
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-[#eef0f5] transition-colors duration-300 dark:bg-[#0d1117] flex items-center justify-center ">
        {/* Background Glow */}
        <div className="absolute h-125 w-125 rounded-full bg-green-400/30 blur-[140px]" />

        {/* Left Phone */}
        <motion.div
          animate={
            hovered
              ? {
                  x: -500,
                  y: 150,
                  scale: 0.15,
                  opacity: 0,
                  rotate: -15,
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  rotate: -5,
                }
          }
          transition={{
            duration: 3.2,
            ease: [0.25, 1, 0.35, 1],
          }}
          className="absolute -left-20 bottom-20 hidden lg:block"
        >
          <Image
            src="/featured-visuals-left-image.8cb74f32.webp"
            alt="Left Phone"
            width={300}
            height={500}
            className="object-contain"
          />
        </motion.div>

        {/* Right Phone */}
        <motion.div
          animate={
            hovered
              ? {
                  x: 220,
                  y: -80,
                  scale: 0,
                  opacity: 0,
                  rotate: 25,
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  rotate: 2,
                }
          }
          transition={{
            duration: 3.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute -right-22.5 top-14 hidden lg:block"
        >
          <Image
            src="/featured-visuals-right-image.9ade6eff.webp"
            alt="Right Phone"
            width={280}
            height={500}
            className="object-contain"
          />
        </motion.div>

        {/* Card */}
        <motion.div
          animate={
            hovered
              ? {
                  y: 180,
                  scale: 0,
                  opacity: 0,
                  rotate: 35,
                }
              : {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  rotate: 2,
                }
          }
          transition={{
            duration: 1.7,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute right-[18%] bottom-20 hidden lg:block"
        >
          <Image
            src="/featured-visuals-center-image.8ed6d772.webp"
            alt="Card"
            width={180}
            height={180}
            className="object-contain"
          />
        </motion.div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl text-center">
          {/* Badge */}
          <div className="inline-flex rounded-full bg-white/40  text-xs p-2 font-medium tracking-wide text-gray-600 dark:text-white shadow-sm backdrop-blur">
            AI-POWERED CONVERSATIONS
          </div>

          {/* Heading */}
          <h1 className="mt-8 text-3xl font-light leading-tight text-gray-900 dark:text-white md:text-7xl lg:text-[80px]">
            Ease Your Conversation
            <br />
            With A{" "}
            <span
              className="italic font-normal"
              style={{ fontFamily: "serif" }}
            >
              Smart Bot
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-8 max-w-3xl text-sm leading-8 text-gray-600 dark:text-white md:text-lg">
            From client queries to service updates, Tekobot streamlines
            communication, enhances engagement, and ensures faster resolutions —
            all in one intelligent platform!
          </p>

          {/* Button */}
          <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className=" mt-5"
          >
            <HoverButton
              text="EXPERIENCE TEKOBOT"
              onClick={() => router.push("/src/contact")}
            />
          </div>
        </div>
      </section>
      <ImageLoop />
    </>
  );
}
