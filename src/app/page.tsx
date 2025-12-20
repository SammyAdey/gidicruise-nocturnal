"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useAudio } from "@/components/AudioProvider";

export default function Home() {
  const { play } = useAudio();

  useEffect(() => {
    // Auto-play audio when page loads
    const timer = setTimeout(() => {
      play();
    }, 100);

    return () => clearTimeout(timer);
  }, [play]);
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-50 font-sans dark:bg-black">
      <div className="relative z-10 flex min-h-screen overflow-hidden w-screen items-center justify-center sm:items-start">
        <Image
          className="absolute top-0 h-screen hidden md:block w-full z-10"
          src="/images/ovmbr/ovmbr-title-2.png"
          alt="Title Card"
          width={1512}
          height={24}
        />
        <Image
          className="absolute top-0 h-screen hidden md:block w-full"
          src="/images/ovmbr/ovmbr.png"
          alt="BG Image"
          width={1400}
          height={24}
        />
        <Image
          className="absolute top-0 h-screen block md:hidden w-full"
          src="/images/ovmbr/ovmbr-bg-mobile.jpg"
          alt="BG Image"
          width={1400}
          height={24}
        />
      </div>
      <Image
        className="absolute bottom-0 left-0 "
        src="/images/leaves-1.png"
        alt="Title Card"
        width={363}
        height={24}
      />
      <Image
        className="absolute bottom-0 right-0 "
        src="/images/leaves-2.png"
        alt="Title Card"
        width={363}
        height={24}
      />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute bottom-[50px] flex md:flex-row flex-col gap-4 left-1/2 z-10 w-full max-w-md md:max-w-none px-4 md:px-0 items-center justify-center">
        <Link
          href="https://www.theexhibit.co/events/GXOO-2025-qu4sl167n"
          className="w-full md:w-auto px-6 md:px-10 py-4 md:py-3 min-h-[48px] cursor-pointer bg-[#FFD926] hover:bg-[#D13833] text-black hover:text-white flex items-center justify-center gap-2 font-bold text-base md:text-lg rounded-lg transition-all duration-300 ease-in-out active:scale-95 shadow-lg hover:shadow-xl"
        >
          Buy Tickets (N)
          <ArrowRight className="-rotate-[15deg]" />
        </Link>
        <Link
          href="https://link.dice.fm/bc1b3c86c67d"
          className="w-full md:w-auto px-6 md:px-10 py-4 md:py-3 min-h-[48px] cursor-pointer bg-[#FFD926] hover:bg-[#D13833] text-black hover:text-white flex items-center justify-center gap-2 font-bold text-base md:text-lg rounded-lg transition-all duration-300 ease-in-out active:scale-95 shadow-lg hover:shadow-xl"
        >
          Buy Tickets (£/$)
          <ArrowRight className="-rotate-[15deg]" />
        </Link>
        <Link
          href="https://paystack.shop/ovmbr-cruise"
          className="w-full md:w-auto px-6 md:px-10 py-4 md:py-3 min-h-[48px] cursor-pointer bg-[#FFD926] hover:bg-[#D13833] text-black hover:text-white flex items-center justify-center gap-2 font-bold text-base md:text-lg rounded-lg transition-all duration-300 ease-in-out active:scale-95 shadow-lg hover:shadow-xl"
        >
          Table Packages
          <ArrowRight className="-rotate-[15deg]" />
        </Link>
      </div>
    </div>
  );
}
