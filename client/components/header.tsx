"use client";

import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

export default function Header() {
  const { resolvedTheme } = useTheme();

  return (
    <header
      className="
       top-0 z-50 h-20
    bg-[#eef0f5]/95
    dark:bg-[#0d1117]/95
    backdrop-blur-xl
    transition-colors duration-300
      "
    >
      <div className="flex h-full items-center pl-6 pt-2 pr-6">
        <Link href="/" className="flex items-center">
          <Image
            src={
              resolvedTheme === "dark"
                ? "/logo-white.6c0dc2e1.webp"
                : "/logo-black.4472d4a1.webp"
            }
            alt="Tekobot"
            width={72}
            height={72}
            className="h-16 w-auto object-contain"
            priority
          />
        </Link>
      </div>
    </header>
  );
}
