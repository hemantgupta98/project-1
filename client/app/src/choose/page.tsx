"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, Variants } from "framer-motion";
import HoverButton from "@/components/ui/hoverButton";

const containerStagger: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 80,
    },
  },
};

const features = [
  {
    title: "Proven WhatsApp Expertise",
    description:
      "Trusted by businesses to simplify, scale, and strengthen customer engagement.",
  },
  {
    title: "Instant Replies, 24/7",
    description:
      "Never miss a customer again. Tekobot answers every query—day or night.",
  },
  {
    title: "Made Just for Your Business",
    description:
      "We design chatbots that fit your business type, your customers, and your goals.",
  },
  {
    title: "Data-Driven Insights",
    description:
      "Real-time analytics to track leads, monitor campaigns, and boost ROI.",
  },
  {
    title: "ROI-Focused Results",
    description:
      "Higher conversions, lower costs, and faster customer resolutions.",
  },
];
const steps = [
  {
    number: "1",
    title: "Consultation",
    description:
      "We understand your business flow, requirements, and customer needs.",
  },
  {
    number: "2",
    title: "Custom Bot Creation",
    description:
      "We design and build a personalized bot tailored to your goals.",
  },
  {
    number: "3",
    title: "Ready to Launch",
    description:
      "Your bot goes live & fully set to engage, support, and grow your business.",
  },
];
export default function WhyChoose() {
  const router = useRouter();
  return (
    <section className="bg-[#eef0f5] py-24 transition-colors duration-300 dark:bg-[#0d1117] border-gray-300 dark:border-gray-700 text-slate-600 dark:text-slate-300">
      {" "}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-7xl px-6"
      >
        {/* Heading */}{" "}
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-light text-gray-900 dark:text-white md:text-5xl">
            Why Choose
            <span
              className="italic font-normal"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Tekobot?
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            The Smart Business Advantage — Built for Growth{" "}
          </p>
        </div>
        {/* Content */}
        <motion.div
          className="grid p-10  items-center gap-5 lg:grid-cols-[0.95fr_0.75fr]"
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {" "}
          {/* Left Side */}
          <motion.div variants={containerStagger}>
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={fadeUp}
                className="relative border-b border-gray-300 dark:border-gray-700 py-4"
              >
                <h3 className="text-2xl font-light text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2  text-sm leading-8 text-gray-500 dark:text-gray-400">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
          {/* Right Side */}
          <motion.div variants={fadeUp}>
            <div className="overflow-hidden">
              <Image
                src="/why-tekobot.webp"
                alt="Why Choose Tekobot"
                width={700}
                height={900}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
      <div className="mt-18 flex justify-center items-center">
        <HoverButton
          text="LET'S TALK"
          onClick={() => router.push("/src/contact")}
        />
      </div>
      <div className=" flex items-center justify-center px-6 py-20">
        <div className="max-w-7xl w-full">
          {/* Heading */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="text-center mb-24"
          >
            <motion.h1
              variants={fadeUp}
              className="text-2xl md:text-5xl font-light leading-tight"
            >
              From idea to execution <br /> you&apos;re live without the hassle.
            </motion.h1>
          </motion.div>
          {/* Steps */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-0"
          >
            {steps.map((step) => (
              <div key={step.number} className="relative text-center">
                {/* Background Number */}
                <motion.span
                  variants={fadeUp}
                  className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-8 text-[140px] md:text-[180px] font-semibold text-gray-300/30 select-none"
                >
                  {step.number}
                </motion.span>
                {/* Content */}
                <motion.div variants={fadeUp} className="relative z-10 pt-30">
                  <h2 className="text-3xl font-light mb-2">{step.title}</h2>
                  <p className=" text-lg leading-relaxed max-w-sm mx-auto">
                    {step.description}
                  </p>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
