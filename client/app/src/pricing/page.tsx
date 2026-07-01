"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import HoverButton from "@/components/ui/hoverButton";
import { useRouter } from "next/navigation";

const features = [
  "One-time setup",
  "24×7 WhatsApp automation",
  "Dashboard to track all leads",
  "5 labels for lead categories",
  "Automated lead reminders & follow-up tracking",
  "Built-in meeting & calendar scheduling",
  "Unlimited messages (as per credit balance)",
  "Unlimited comments per user / lead",
  "Live credits passbook",
  "Call & email support",
  "We build the flow for you",
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80 },
  },
};

export default function PricingPlan() {
  const [currentImage, setCurrentImage] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5500); // Change every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  const images = ["/cta-1.webp", "/cta-2.webp", "/cta-3.webp"];
  const router = useRouter();
  return (
    <section className="w-full bg-[#eef0f5] dark:bg-[#0d1117] transition-colors duration-300 py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-light text-slate-600 dark:text-slate-300">
            Pricing <span className="italic font-serif font-normal">plan</span>
          </h2>

          <p className="mt-5 text-lg text-gray-500">
            Flexible AI Pricing plans for every business need
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2  items-center justify-items-center">
          {/* Left Card */}
          <div className="border p-10 border-gray-200 rounded-sm shadow-sm  max-w-125 w-full text-slate-600 dark:text-slate-500 bg-[#eef0f5] dark:bg-[#0d1117] transition-colors   duration-300 ">
            {/* Badge */}
            <span className="inline-block rounded-full bg-[#e0e1e3] dark:bg-[#fdfdfd] transition-colors duration-300  px-4 py-2 text-xs font-semibold tracking-wider uppercase ">
              Tekobot WhatsApp Automation
            </span>

            {/* Price */}
            <h3 className="mt-6 text-5xl font-bold ">₹1500/- Month*</h3>

            {/* Button */}
            <HoverButton
              text="GET STARTED"
              onClick={() => router.push("/src/contact")}
            />
            {/* Features */}
            <div className="mt-10 space-y-4">
              {features.map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-slate-600 dark:text-slate-300 shrink-0 mt-1"
                  />
                  <p className="text-base text-slate-600 dark:text-slate-300">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center items-center w-full">
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 bg-emerald-300 blur-[120px] opacity-40 rounded-full"></div>
              <Image
                src="/price-image-2.236f313e.webp"
                alt="Pricing"
                width={500}
                height={1250}
                className="relative z-10 object-contain"
                priority
              />
            </div>
          </div>
        </div>
        <section className="py-20">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="max-w-6xl mx-auto px-6 text-slate-900 dark:text-slate-300"
          >
            {/* First Row */}
            <div className="flex flex-wrap items-center justify-center gap-5">
              <h2 className="text-4xl sm:text-6xl md:text-5xl font-light">
                Your Business
              </h2>

              {/* Animated Image */}
              <div className="relative h-22.5 w-55 overflow-hidden rounded-full bg-white shadow-sm flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage}
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-100%" }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Image
                      src={images[currentImage]}
                      alt="Business"
                      fill
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <h2 className="text-3xl sm:text-5xl md:text-5xl font-light">
                Transformation
              </h2>
            </div>

            {/* Second Row */}
            <div className="mt-8 flex justify-center">
              <h3
                className="text-5xl sm:text-4xl md:text-6xl italic font-light"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Starts Today
              </h3>
            </div>
          </motion.div>
        </section>
      </div>
    </section>
  );
}
