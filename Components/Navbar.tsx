import React from "react";

export default function Navbar() {
  // Navigation Links Data
  const navLinks = [
    "Skins",
    "Case",
    "Magsafe Accessories",
    "Laptop Sleeves",
    "How To Apply Skins",
    "Reviews",
    "Help",
  
  ];

  return (
  
    <nav className="w-full bg-[#F5F5F7]">
   
      <ul className="w-full flex justify-between items-center mx-auto  h-11 text-sm text-gray-800 tracking-wide">
        <div className="w-[20%]  pl-16">
          <img className="text-black w-20 h-8" src="/logo1.png" alt="" />
        </div>
<div className="w-[59%] flex justify-center items-center gap-8 ">
        {/* 2. Navigation Text Links */}
        {navLinks.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity duration-300"
            >
              {link}
            </a>
          </li>
        ))}

        {/* 3. Search Icon */}
        <li className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-3.5 stroke-current stroke-[1.5]" // Thinner stroke to match design
            fill="none"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </li>

        {/* 4. Shopping Bag Icon */}
        <li className="cursor-pointer opacity-80 hover:opacity-100 transition-opacity duration-300">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-3.5 stroke-current stroke-[1.5] fill-none"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </li>
</div>

      </ul>
    </nav>
  );
}
