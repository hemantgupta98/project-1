"use client";

import Image from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";

export default function Footer() {
  const { resolvedTheme } = useTheme();

  const links = [
    { name: "About Us", href: "/src/about" },
    { name: "Why Choose Tekobot", href: "/src/choose" },
    { name: "Reviews", href: "/src/review" },
    { name: "Pricing", href: "/src/pricing" },
    { name: "Privacy Policy", href: "/src/privacy" },
    { name: "Terms Of Service", href: "/src/term" },
    { name: "Contact", href: "/src/contact" },
  ];

  return (
    <>
      <div className="bg-[#eef0f5] dark:bg-[#0d1117] transition-colors duration-300">
        <footer className="relative  overflow-hidden ">
          {/* Background Text */}
          <div className="pointer-events-none absolute inset-0 flex justify-center overflow-hidden select-none">
            <h1 className=" pt-2 z-100 whitespace-nowrap font-extrabold uppercase leading-none tracking-tight text-black/5 dark:text-white/50 text-5xl xs:text-6xl sm:text-7xl md:text-8xl lg:text-[180px] xl:text-[240px] 2xl:text-[290px] tra">
              TEKOBOT
            </h1>
          </div>

          {/* Content */}
          <div className="relative z-10 mx-auto mt-15 max-w-7xl px-6 pt-56 pb-0 lg:px-20">
            <div className="grid gap-10 lg:grid-cols-3">
              {/* Left */}
              <div>
                <Image
                  src={
                    resolvedTheme === "dark"
                      ? "/logo-white.6c0dc2e1.webp"
                      : "/logo-black.4472d4a1.webp"
                  }
                  alt="Tekobot"
                  width={300}
                  height={300}
                  className="mb-8 h-32 w-32 object-contain"
                  priority
                />
                <p className="max-w-md text-[18px] leading-[1.7] text-slate-600 dark:text-slate-300">
                  Tekobot simplifies business communication with smart WhatsApp
                  automation. From instant replies to lead tracking, we help you
                  engage better and grow faster.
                </p>
              </div>

              {/* Links */}
              <div>
                <h3 className="mb-6 text-[30px] font-medium text-slate-900 dark:text-white">
                  Important Link
                </h3>

                <ul className="space-y-2">
                  {links.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="inline-block text-[18px] font-normal text-slate-700 transition-all duration-300 hover:translate-x-2 hover:text-blue-500 dark:text-slate-300 dark:hover:text-blue-500"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact */}
              <div>
                <h3 className="mb-6 text-[30px] font-medium text-slate-900 dark:text-white">
                  Contact Information
                </h3>

                <div className="space-y-6 text-[18px] leading-[1.8] text-slate-700 dark:text-slate-300">
                  <p>
                    Branch Office: H no 83, Near Luthi Tower
                    <br />
                    Post Office Rd, Mango, Jamshedpur, Jharkhand 831012
                  </p>

                  <p>
                    Email:&nbsp;
                    <a
                      href="mailto:support@teckat.com"
                      className="transition hover:text-sky-500"
                    >
                      support@teckat.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Divider */}
            <div className="mt-20 border-t border-slate-300 dark:border-slate-700" />

            {/* Bottom */}
            <div className="flex flex-col items-center justify-center gap-1 py-9 text-center">
              <p className="text-md text-slate-700 dark:text-slate-300">
                © 2026 Tekobot.in | All Rights Reserved.
              </p>

              <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                A unit of
                <Image
                  src="/teckat-logo.ef3caa4f.png"
                  alt="Teckat"
                  width={28}
                  height={28}
                />
                <span className="font-semibold text-slate-900 dark:text-white">
                  Teckat.com
                </span>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
