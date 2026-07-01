"use client";

import { useForm } from "react-hook-form";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import HoverButton from "@/components/ui/hoverButton";

type ContactFormData = {
  fullName: string;
  companyName: string;
  address: string;
  phone: string;
  subject: string;
  email: string;
  brief: string;
};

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

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>();
  const [currentImage, setCurrentImage] = useState(0);

  const onSubmit = async (data: ContactFormData) => {
    console.log(data);
    reset();
    alert("Thanks--for message.");
  };
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5500); // Change every 2.5 seconds

    return () => clearInterval(interval);
  }, []);

  const images = ["/cta-1.webp", "/cta-2.webp", "/cta-3.webp"];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden bg-[#eef0f5] py-24 transition-colors duration-300 dark:bg-[#0d1117]"
    >
      {" "}
      <motion.div
        variants={containerStagger}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mx-auto max-w-3xl px-6"
      >
        {/* Heading */}
        <div className="relative mb-16 text-center">
          <div className="absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 -translate-y-12 rounded-full bg-[radial-gradient(circle,rgba(126,255,72,0.45)_0%,rgba(0,255,204,0.35)_35%,transparent_75%)] blur-3xl" />

          <motion.span
            variants={fadeUp}
            className="relative z-10 inline-flex rounded-full bg-green-100 px-4 py-1 text-[11px] font-semibold uppercase tracking-widest text-green-700"
          >
            Contact
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="relative z-10 mt-5 text-5xl font-light tracking-tight text-gray-900 dark:text-white md:text-7xl"
          >
            Let&apos;s Work Together
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="relative z-10 mt-4 text-sm text-gray-500 dark:text-gray-400"
          >
            Automate Your Sales & Support with Tekobot WhatsApp Chatbot.
          </motion.p>
        </div>

        <motion.form
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-7"
          noValidate
        >
          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Full Name <span className="text-green-500">*</span>
            </label>

            <input
              type="text"
              placeholder="Enter your full name"
              {...register("fullName", {
                required: "Full name is required",
              })}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-gray-700 dark:bg-[#161b22] dark:text-white"
            />

            {errors.fullName && (
              <p className="mt-1 text-sm text-red-500">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Company */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Company Name
            </label>

            <input
              type="text"
              placeholder="Your company name"
              {...register("companyName")}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-gray-700 dark:bg-[#161b22] dark:text-white"
            />
          </div>

          {/* Address */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Address
            </label>

            <input
              type="text"
              placeholder="Your company address"
              {...register("address")}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-gray-700 dark:bg-[#161b22] dark:text-white"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Your Phone Number
            </label>

            <input
              type="tel"
              placeholder="Your phone number"
              {...register("phone", {
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter a valid 10-digit phone number",
                },
              })}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-gray-700 dark:bg-[#161b22] dark:text-white"
            />

            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Subject */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Subject
            </label>

            <input
              type="text"
              placeholder="Subject of your message"
              {...register("subject")}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-gray-700 dark:bg-[#161b22] dark:text-white"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Work Email <span className="text-green-500">*</span>
            </label>

            <input
              type="email"
              placeholder="name@company.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+\.\S+$/,
                  message: "Enter a valid email",
                },
              })}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-gray-700 dark:bg-[#161b22] dark:text-white"
            />

            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Brief */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-800 dark:text-gray-200">
              Brief <span className="text-green-500">*</span>
            </label>

            <textarea
              rows={7}
              placeholder="Tell us about your project goals and timeline"
              {...register("brief", {
                required: "Brief is required",
                minLength: {
                  value: 20,
                  message: "Please write at least 20 characters",
                },
              })}
              className="w-full resize-none rounded-md border border-gray-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-500 dark:border-gray-700 dark:bg-[#161b22] dark:text-white"
            />

            {errors.brief && (
              <p className="mt-1 text-sm text-red-500">
                {errors.brief.message}
              </p>
            )}
          </div>

          <div className="pt-4 text-center">
            <HoverButton
              text={`${isSubmitting ? "Sending..." : "Send Message"}`}
            />
          </div>
        </motion.form>
      </motion.div>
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
};

export default Contact;
