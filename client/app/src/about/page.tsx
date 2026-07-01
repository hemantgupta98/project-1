"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { motion, type Variants } from "framer-motion";
import FeatureCard from "@/components/ui/featured";
import HoverText from "@/components/ui/hoverButton2";
import { useRouter } from "next/navigation";

const containerStagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80 },
  },
};

const features = [
  {
    title: "Maximize Leads, Optimize Sales",
    description:
      "Turn every click into a customer with Click-to-WhatsApp ads that bring leads directly to your inbox.",
    lightIcon: "/services-dark-icon-1.webp",
    darkIcon: "/services-light-icon-1.webp",
  },
  {
    title: "Organize Leads, Track Success",
    description: "No more scattered data — manage all leads from WhatsApp.",
    lightIcon: "/services-dark-icon-2.webp",
    darkIcon: "/services-light-icon-22.webp",
  },
  {
    title: "Campaign & Team Analytics",
    description:
      "See what's working in real time. Measure campaign performance, track your team's productivity, and optimize instantly.",
    lightIcon: "/services-dark-icon-3.webp",
    darkIcon: "/services-light-icon-3.webp",
  },
  {
    title: "Multilingual Conversations",
    description:
      "Break language barriers effortlessly. Engage customers worldwide with AI-powered multilingual support.",
    lightIcon: "/services-dark-icon-4.webp",
    darkIcon: "/services-light-icon-4.webp",
  },
  {
    title: "Streamline Queries, Boost Efficiency",
    description:
      "Automate FAQs, reminders, and service requests to free up time and deliver faster resolutions.",
    lightIcon: "/services-dark-icon-5.webp",
    darkIcon: "/services-light-icon-5.webp",
  },
  {
    title: "Infinite WhatsApp Broadcast Reach",
    description:
      "Reach unlimited customers with Meta-approved WhatsApp broadcasts, built for effortless scale.",
    lightIcon: "/services-dark-icon-6.webp",
    darkIcon: "/services-light-icon-6.webp",
  },
];

export default function Page() {
  const router = useRouter();
  return (
    <main className="w-full py-20 bg-[#eef0f5]  transition-colors duration-300 dark:bg-[#0d1117]">
      <motion.div
        variants={containerStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto max-w-5xl px-6 md:px-10 space-y-24"
      >
        {/* Section 1 */}
        <motion.div variants={fadeUp} className="mx-auto max-w-5xl pt-20">
          <ScrollReveal
            textClassName="text-center"
            blurStrength={50}
            start="top 100%"
            end="bottom top"
          >
            Tekobot is a customized and personalized WhatsApp bot that
            simplifies communication between businesses and customers. Tekobot
            provides round-the-clock support, including rapid response to
            queries, automation of service requests, reminders, and update
            sharing. Smart automation, quick fixes, and personalized
            interactions improve customer happiness while saving time and
            increasing productivity for organizations of all sizes.
          </ScrollReveal>
        </motion.div>

        {/* Section 2 */}
        <section className="w-full">
          <div className="flex flex-col justify-between gap-16 lg:flex-row lg:items-start ">
            {/* Left Side */}
            <div className="max-w-3xl">
              <motion.h1
                variants={fadeUp}
                className="text-3xl font-light leading-[1.1] tracking-tight  md:text-3xl text-gray-900 dark:text-white"
              >
                Simplifying Communication
                <br />
                with WhatsApp Bots
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-4 text-4xl italic text-gray-900 dark:text-white md:text-4xl"
                style={{ fontFamily: "serif" }}
              >
                Designed for You
              </motion.p>
            </div>

            {/* Right Side */}
            <div className="flex max-w-md flex-col items-start lg:items-end">
              <motion.p
                variants={fadeUp}
                className="text-lg font-light leading-relaxed text-gray-600 dark:text-white lg:text-right md:text-xl"
              >
                Streamline client interactions with Tekobot—your smart WhatsApp
                bot for faster growth.
              </motion.p>

              <HoverText
                className=" mt-5 border-white/50"
                text="ENGAGE.AUTOMATE.GROW"
                onClick={() => router.push("/src/contact")}
              />
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <motion.div
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="overflow-hidden border border-[#d9d9d9]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                title={feature.title}
                description={feature.description}
                lightIcon={feature.lightIcon}
                darkIcon={feature.darkIcon}
                className={`
        border-b border-[#d9d9d9]
        ${(index + 1) % 3 === 0 ? "lg:border-r-0" : "lg:border-r"}
        ${index >= features.length - 3 ? "lg:border-b-0" : ""}
      `}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>
    </main>
  );
}
