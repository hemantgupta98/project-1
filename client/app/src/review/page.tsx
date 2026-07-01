"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { motion, Variants } from "framer-motion";

type Testimonial = {
  id: number;
  name: string;
  role: string;
  image: string;
  rating: number;
  review: string;
};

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

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ananya Mehta",
    role: "Marketing Manager",
    image: "/review-icon-1.webp",
    rating: 5,
    review:
      "We started using the WhatsApp automation 3 months ago, and honestly, it has made lead follow-ups so much easier. Now, all my team needs to do is check the dashboard — no more missed leads!",
  },
  {
    id: 2,
    name: "Rohit Verma",
    role: "Owner",
    image: "/review-icon-2.webp",
    rating: 4,
    review:
      "Earlier we used to manually reply to every customer inquiry, which took a lot of time. With this bot, replies are instant and customers are happier. Sales calls have definitely gone up.",
  },
  {
    id: 3,
    name: "Priya Nair",
    role: "Event Planner",
    image: "/review-icon-1.webp",
    rating: 5,
    review:
      "The best part is the labels feature. I can easily track which clients are hot leads, follow-ups, or closed deals. Makes my work so much more organised!",
  },
  {
    id: 4,
    name: "Arjun Singh",
    role: "Real Estate",
    image: "/review-icon-4.webp",
    rating: 4,
    review:
      "I was worried about handling too many WhatsApp queries, but this system takes care of it 24x7. I just recharge credits, and it runs smoothly. Totally worth it.",
  },
  {
    id: 5,
    name: "Sneha Patel",
    role: "Boutique Owner",
    image: "/review-icon-1.webp",
    rating: 5,
    review:
      "I'm not very technical, but their team guided me with the flow setup. Now my customers can browse collections, check offers, and even book appointments on WhatsApp. Super easy!",
  },
  {
    id: 6,
    name: "Riya",
    role: "Marketing Executive",
    image: "/review-icon-1.webp",
    rating: 5,
    review:
      "At first I wasn't sure if it would really help, but after trying it I can confidently say it has made my work so much easier. The team was super helpful and the whole experience felt effortless. Highly recommend!",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-[#eef0f9] py-24 dark:bg-[#0d1117] transition-colors duration-300">
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="mx-auto max-w-7xl px-6"
      >
        {/* Heading */}

        <div className="mb-16 text-center">
          <motion.h2
            variants={fadeUp}
            className="text-5xl font-light text-gray-900 dark:text-white md:text-6xl"
          >
            What our{" "}
            <span
              className="italic font-normal"
              style={{ fontFamily: "Georgia, serif" }}
            >
              clients say
            </span>
          </motion.h2>

          <p className="mx-auto mt-5 max-w-3xl text-lg text-gray-500 dark:text-gray-400">
            Here&apos;s what our clients across India have to say about their
            experience with us.
          </p>
        </div>

        {/* Cards */}

        <div className="flex justify-center items-center w-full px-0 md:px-5 xl:px-10">
          <div className="grid w-full max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
            {testimonials.map((item) => (
              <div
                key={item.id}
                className="flex h-full flex-col border border-gray-300 bg-[#eef0f5] dark:bg-[#0d1117] transition-colors duration-300 dark:border-gray-800"
              >
                {/* Review */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className="flex-1 p-8"
                >
                  <motion.div variants={fadeUp} className="mb-6 flex">
                    {Array.from({ length: item.rating }).map((_, index) => (
                      <Star
                        key={index}
                        size={20}
                        className="fill-emerald-500 text-emerald-500"
                      />
                    ))}
                  </motion.div>

                  <motion.p
                    variants={fadeUp}
                    className="text-[17px] italic leading-10 text-gray-500 dark:text-gray-300"
                  >
                    {item.review}
                  </motion.p>
                </motion.div>

                {/* Footer */}
                <motion.div
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  className="flex items-center gap-4 border-t border-gray-200 p-6 dark:border-gray-700"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={56}
                    height={56}
                    className="h-14 w-14 object-cover"
                  />

                  <div>
                    <h3 className="text-3xl font-light text-gray-900 dark:text-white">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-base text-gray-500 dark:text-gray-400">
                      {item.role}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
