import React from "react";

export default function Offers() {
  return (
    <div className="w-full bg-white border-b border-gray-100 py-3 flex items-center justify-center">
      {/* Container to control max width and alignment */}
      <div className="flex items-center justify-center gap-12 w-full max-w-7xl px-4">
        {/* Left Icon (Chevron) */}
        <button className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5" // Size adjusted to match image
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        {/* Text Content */}
        <p className="text-[14px] text-gray-900 font-normal text-center leading-normal">
          Order by 12/22 for free delivery of in-stock items by 12/24. See
          checkout for specific delivery dates and options.
        </p>

        {/* Right Icon (Chevron) */}
        <button className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5" // Size adjusted to match image
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
