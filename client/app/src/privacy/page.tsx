"use client";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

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

export default function PrivacyPolicyPage() {
  const [currentImage, setCurrentImage] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5500); // Change every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  const images = ["/cta-1.webp", "/cta-2.webp", "/cta-3.webp"];
  return (
    <motion.section
      variants={containerStagger}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="relative overflow-hidden bg-[#eef0f5] dark:bg-[#0d1117] transition-colors duration-300  py-24"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-28 h-70 w-70 -translate-x-1/2 rounded-full bg-linear-to-br from-lime-400/60 via-emerald-300/40 to-cyan-300/40 blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        {/* Badge */}
        <motion.div variants={fadeUp} className="mb-6 flex justify-center">
          <span className="rounded-full bg-emerald-200/70 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-900 dark:text-slate-300">
            TEKOBOT
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={fadeUp}
          className="mb-20 text-center text-7xl font-light text-slate-900 dark:text-slate-300 md:text-7xl"
        >
          Privacy &{" "}
          <span className="font-serif italic font-normal">Policy</span>
        </motion.h1>

        {/* Content */}
        <div className="mx-auto max-w-7xl text-slate-600 dark:text-slate-300">
          <motion.p
            variants={fadeUp}
            className="mb-14 text-[18px] leading-10 text-slate-900 dark:text-slate-300 md:text-[22px]"
          >
            At Teckat Services Pvt. Ltd., we value your privacy and are
            committed to protecting your personal information. This Privacy
            Policy explains how TEKOBOT collects, uses, and safeguards your data
            when you use our WhatsApp automation services.
          </motion.p>

          {/* Section 1 */}
          <motion.div variants={fadeUp} className="mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              1. Information We Collect
            </h2>

            <ul className="list-disc space-y-3 pl-6 text-xl leading-8 text-slate-600 dark:text-slate-300">
              <li>
                Basic details such as name, phone number, and business
                information.
              </li>
              <li>
                Messages, preferences, and interactions shared with TEKOBOT.
              </li>
              <li>
                Non-personal technical information like device type, browser,
                and usage data.
              </li>
            </ul>
          </motion.div>

          {/* Section 2 */}
          <motion.div variants={fadeUp} className="mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              2. How We Use Your Information
            </h2>

            <ul className="list-disc space-y-3 pl-6 text-xl leading-8 text-slate-600 dark:text-slate-300">
              <li>
                To deliver WhatsApp automation and customer support services.
              </li>
              <li>
                To improve performance, track leads, and provide better
                insights.
              </li>
              <li>
                To share important updates, notifications, or service-related
                communication.
              </li>
            </ul>
          </motion.div>

          {/* Section 3 */}
          <motion.div variants={fadeUp} className="mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              3. Sharing of Information
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              We do not sell or misuse your data. Your information is only
              shared with trusted service providers (e.g., WhatsApp Cloud API,
              hosting partners) as required to operate TEKOBOT securely.
            </p>
          </motion.div>

          {/* Section 4 */}
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              4. Data Security
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              We use industry-standard security measures to protect your
              information. However, while we strive to safeguard your data, no
              online platform is 100% secure.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              5. Your Rights
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              You can request correction or deletion of your personal data
              anytime by writing to us at support@teckat.com. Please note that
              certain data may be retained as required by law.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              6. Updates to This Policy
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              We may update this Privacy Policy from time to time. Any changes
              will be posted on our website, and continued use of TEKOBOT will
              imply acceptance of the updated policy.
            </p>
          </motion.div>
          <motion.div variants={fadeUp}>
            <h2 className="mb-5 text-5xl font-light ">Contact Us</h2>

            <p className="text-xl leading-9 ">
              For queries or concerns, contact us at:
              <span className=" text-xl font-semibold">support@teckat.com</span>
            </p>
          </motion.div>
        </div>
      </div>
      <section className="py-20">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-6xl mx-auto px-6 text-slate-600 dark:text-slate-300"
        >
          {/* First Row */}
          <div className="flex flex-wrap items-center justify-center gap-5">
            <h2 className="text-4xl sm:text-6xl md:text-5xl font-light">
              Ready to scale
            </h2>

            {/* Animated Image */}
            <div className="relative h-22.5 w-55 overflow-hidden rounded-full bg-white shadow-sm flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentImage}
                  initial={{ y: "100%" }} // Next image starts below
                  animate={{ y: "0%" }} // Moves to center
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
              with
            </h2>
          </div>

          {/* Second Row */}
          <div className="mt-8 flex justify-center">
            <h3
              className="text-5xl sm:text-4xl md:text-6xl italic font-light"
              style={{ fontFamily: "Georgia, serif" }}
            >
              WhatsApp automation?
            </h3>
          </div>
        </motion.div>
      </section>
    </motion.section>
  );
}
