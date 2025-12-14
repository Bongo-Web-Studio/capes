import React from "react";
import { FiPhone } from "react-icons/fi";
import { FaGlobe } from "react-icons/fa";

export default function AppleStyleFooter() {
  return (
    <footer className="bg-[#1D1D1F] w-full">
      <div className="max-w-5xl mx-auto px-6 py-5 text-[#9C9C9D]  text-[12px]">
        <h1>
          1. Trade‑in values will vary based on the condition, year, and
          configuration of your eligible trade‑in device. Not all devices are
          eligible for credit. You must be at least the age of majority to be
          eligible to trade in for credit or for an Apple Gift Card. Trade‑in
          value may be applied toward qualifying new device purchase, or added
          to an Apple Gift Card. Actual value awarded is based on receipt of a
          qualifying device matching the description provided when estimate was
          made. Sales tax may be assessed on full value of a new device
          purchase. In‑store trade‑in requires presentation of a valid photo ID
          (local law may require saving this information). Offer may not be
          available in all stores and may vary between in‑store and online
          trade‑in. Some stores may have additional requirements. Apple or its
          trade‑in partners reserve the right to refuse, cancel, or limit
          quantity of any trade‑in transaction for any reason. More details are
          available from Apple’s trade-in partner for trade‑in and recycling of
          eligible devices. Restrictions and limitations may apply.
        </h1>
        <h1 className="mt-2">
          To access and use all Apple Card features and products available only
          to Apple Card users, you must add Apple Card to Wallet on an iPhone or
          iPad that supports and has the latest version of iOS or iPadOS. Apple
          Card is subject to credit approval, available only for qualifying
          applicants in the United States, and issued by Goldman Sachs Bank USA,
          Salt Lake City Branch.
        </h1>
        <h1 className="mt-2">
          Apple Payments Services LLC, a subsidiary of Apple Inc., is a service
          provider of Goldman Sachs Bank USA for Apple Card and Savings
          accounts. Neither Apple Inc. nor Apple Payments Services LLC is a
          bank.
        </h1>
        <h1 className="mt-2">
          If you reside in the U.S. territories, please call Goldman Sachs at
          877-255-5923 with questions about Apple Card.
        </h1>
        <h1 className="mt-2">
          Learn more about how Apple Card applications are evaluated at
          support.apple.com/kb/HT209218.
        </h1>
        <h1 className="mt-2">
          A subscription is required for Apple Arcade, Apple Fitness+, Apple
          Music, and Apple TV.
        </h1>
        <h1 className="mt-2">
          Features are subject to change. Some features, applications, and
          services may not be available in all regions or all languages.
        </h1>

        <div className="border-t border-neutral-500 mt-5 mb-5"></div>
        {/* Top grid: columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8  ">
          <div>
            <h3 className="text-sm  text-white mb-4">
              Shop and Learn
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Store</li>
              <li>Mac</li>
              <li>iPad</li>
              <li>iPhone</li>
              <li>Watch</li>
              <li>Vision</li>
              <li>AirPods</li>
              <li>TV & Home</li>
              <li>AirTag</li>
              <li>Accessories</li>
              <li>Gift Cards</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm  text-white mb-4">Account</h3>
            <ul className="space-y-2 text-sm">
              <li>Manage Your Apple Account</li>
              <li>Apple Store Account</li>
              <li>iCloud.com</li>
            </ul>

            <h3 className="text-sm  text-white mt-6 mb-4">
              Entertainment
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Apple One</li>
              <li>Apple TV</li>
              <li>Apple Music</li>
              <li>Apple Arcade</li>
              <li>Apple Fitness+</li>
              <li>Apple News+</li>
              <li>Apple Podcasts</li>
              <li>Apple Books</li>
              <li>App Store</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm  text-white mb-4">
              Apple Store
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Find a Store</li>
              <li>Genius Bar</li>
              <li>Today at Apple</li>
              <li>Group Reservations</li>
              <li>Apple Camp</li>
              <li>Apple Store App</li>
              <li>Certified Refurbished</li>
              <li>Apple Trade In</li>
              <li>Financing</li>
              <li>Carrier Deals at Apple</li>
              <li>Order Status</li>
              <li>Shopping Help</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm  text-white mb-4">
              For Business
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Apple and Business</li>
              <li>Shop for Business</li>
            </ul>

            <h3 className="text-sm  text-white mt-6 mb-4">
              For Education
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Apple and Education</li>
              <li>Shop for K–12</li>
              <li>Shop for College</li>
            </ul>

            <h3 className="text-sm  text-white mt-6 mb-4">
              For Healthcare
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Apple and Healthcare</li>
            </ul>

            <h3 className="text-sm  text-white mt-6 mb-4">
              For Government
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Apple and Government</li>
              <li>Shop for Veterans and Military</li>
              <li>Shop for State and Local Employees</li>
              <li>Shop for Federal Employees</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm  text-white mb-4">
              Apple Values
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Accessibility</li>
              <li>Education</li>
              <li>Environment</li>
              <li>Inclusion and Diversity</li>
              <li>Privacy</li>
              <li>Racial Equity and Justice</li>
              <li>Supply Chain Innovation</li>
            </ul>

            <h3 className="text-sm  text-white mt-6 mb-4">
              About Apple
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Newsroom</li>
              <li>Apple Leadership</li>
              <li>Career Opportunities</li>
              <li>Investors</li>
              <li>Ethics & Compliance</li>
              <li>Events</li>
              <li>Contact Apple</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm  text-white mb-4">
              Apple Wallet
            </h3>
            <ul className="space-y-2 text-sm">
              <li>Wallet</li>
              <li>Apple Card</li>
              <li>Apple Pay</li>
              <li>Apple Cash</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-10 pt-8" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mt-6 text-sm">
         

          <div className="flex items-center justify-between w-full md:w-auto">
            <p className="text-gray-400">
              Copyright © 2025 Apple Inc. All rights reserved.
            </p>

            <div className="hidden md:flex items-center gap-6 ml-8">
              <nav className="flex items-center gap-4 text-sm text-gray-400">
                <span>Privacy Policy</span>
                <span>|</span>
                <span>Terms of Use</span>
                <span>|</span>
                <span>Sales and Refunds</span>
                <span>|</span>
                <span>Legal</span>
                <span>|</span>
                <span>Site Map</span>
              </nav>

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <FaGlobe />
                <span>United States</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
