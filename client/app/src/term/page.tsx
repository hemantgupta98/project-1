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
          Terms of Service
        </motion.h1>

        {/* Content */}
        <div className="mx-auto max-w-7xl text-slate-600 dark:text-slate-300">
          <motion.p
            variants={fadeUp}
            className="mb-14 text-[18px] leading-10 text-slate-900 dark:text-slate-300 md:text-[22px]"
          >
            Terms of Service Welcome to TEKOBOT, a product of Teckat Services
            Pvt. Ltd. These Terms of service govern your access to and use of
            our WhatsApp automation services. By using TEKOBOT, you agree to
            comply with and be bound by these terms. Please read them carefully
            before using our platform.
          </motion.p>

          {/* Section 1 */}
          <motion.div variants={fadeUp} className="mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              1. Acceptance of Terms
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              By accessing or using TEKOBOT, you agree to these Terms of
              service. If you do not agree, please discontinue using our
              services immediately.
            </p>
          </motion.div>

          {/* Section 2 */}
          <motion.div variants={fadeUp} className="mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              2. Service Overview
            </h2>
            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              TEKOBOT provides WhatsApp automation, lead management, and
              customer engagement tools designed to streamline business
              communication through the WhatsApp Cloud API.
            </p>
          </motion.div>

          {/* Section 3 */}
          <motion.div variants={fadeUp} className="mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              3. Sharing of Information
            </h2>

            <ul className="list-disc space-y-3 pl-6 text-xl leading-8 text-slate-600 dark:text-slate-300">
              <li>
                You agree to use TEKOBOT only for lawful purposes and in
                compliance with all applicable laws and regulations.
              </li>
              <li>
                You are responsible for maintaining the confidentiality of your
                account credentials.
              </li>
              <li>
                You must ensure that any content shared through TEKOBOT does not
                violate the rights of others or contain harmful, illegal, or
                offensive material.
              </li>
            </ul>
          </motion.div>

          {/* Section 4 */}
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              4. Intellectual Property
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              All content, software, and materials on TEKOBOT are owned or
              licensed by TEKOBOT and protected by copyright and trademark laws.
              You may not copy, distribute, or modify any part of the platform
              without prior written consent.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              5. Service Availability
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              We strive to ensure uninterrupted access to TEKOBOT, but we do not
              guarantee that the service will always be available or error-free.
              Scheduled maintenance or technical issues may cause temporary
              downtime.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              6. Limitation of Liability
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              TEKOBOT is provided &apos;as is&apos; without warranties of any
              kind. We are not liable for any direct, indirect, or consequential
              damages arising from your use or inability to use the service.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              7. Third-Party Services
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              TEKOBOT may integrate with third-party services such as WhatsApp
              Cloud API. We are not responsible for the actions, privacy
              practices, or service terms of these third parties.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              8. Termination
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              We reserve the right to suspend or terminate your account at any
              time for violations of these Terms or misuse of the platform.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              9. Changes to Terms
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              TEKOBOT may update these Terms and Conditions from time to time.
              Continued use of our services after any changes indicates your
              acceptance of the updated Terms.
            </p>
          </motion.div>
          <motion.div variants={fadeUp} className=" mb-14">
            <h2 className="mb-5 text-5xl font-light text-slate-900 dark:text-slate-300">
              10. Contact Us
            </h2>

            <p className="text-xl leading-9 text-slate-600 dark:text-slate-300">
              For any questions regarding these Terms, please contact us at:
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
