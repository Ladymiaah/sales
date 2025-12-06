"use client";

import { MenuIcon, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
  return (
    <header>
      <nav className="py-10 sm:py-16 px-10 sm:px-20 flex justify-between items-center ">
        {/* logo & title */}
<div className="flex items-center gap-2 ">
    <Image src="/logo.png" alt="logo" width={40} height={40}  />
    <h1 className="text-lg  text-[#8b8b8b] "> /hello@reel.ai</h1>
</div>

{/* navgation links */}

<ul className="flex gap-6 text-lg text-[#0f0f0f]  ">
  <li className="hidden lg:block"><a href="#products" className="hover:underline">Products</a></li>
  <li className="hidden lg:block"><a href="#customer" className="hover:underline">Customer Stories</a></li>
  <li className="hidden lg:block"><a href="#resources" className="hover:underline">Resources</a></li>
  <li className="hidden lg:block"><a href="#pricing" className="hover:underline">Pricing</a></li>
</ul>

{/* cta buttons */}
<div className="flex items-center gap-10 ">
  <Link href="/Login" className=" font-semibold hidden sm:block text-lg">
    Book A Demo
  </Link>
  <Link href="/SignIn" className="bg-[#111111] text-[#ece7e7]  px-4 sm:px-6 py-2 sm:py-3 text-lg rounded-full hover:bg-[#302f30] transition">
   Get Started
  </Link>
</div>
        {/* mobile menu button  */}
            <button className="sm:hidden text-[#000000]"  onClick={() => setIsOpen(true)}>
                <MenuIcon size={32}/>
            </button>
      </nav>
      {/* mobile menu  */}

              {/* Sidebar Overlay (Mobile) */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 z-40 flex">
          <div className="w-48 bg-[#f7f7f7] shadow-xl p-6 space-y-6 relative">
            {/* Close button */}
            <button
              className="absolute top-4 right-4 text-[#000000]"
              onClick={() => setIsOpen(false)}
            >
              <X size={28} />
            </button>

            {/* Sidebar Links */}
            <ul className="flex flex-col text-lg text-[#3f3a3a] space-y-4 mt-12 ">
  <li><a href="#products" className="hover:underline">Products</a></li>
  <li><a href="#custmer" className="hover:underline">Customer Stories</a></li>
  <li><a href="#resources" className="hover:underline">Resources</a></li>
  <li><a href="#pricing" className="hover:underline">Pricing</a></li>
  <li><Link href="/Login" className="text-[#3f3a3a] font-medium">Book A Demo</Link></li>
            </ul>
          </div>

          {/* Click outside closes sidebar */}
          <div
            className="flex-1"
            onClick={() => setIsOpen(false)}
          ></div>
        </div>
        )}
    </header>
  );
}