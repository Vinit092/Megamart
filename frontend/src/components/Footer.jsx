import React from "react";
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import appleStore from '../assets/appleStore.png'
import googleStore from '../assets/googleStore.png'

const Footer = () => {
  return (
    <footer className="bg-sky-600 text-white">
      
      
      <div className="px-4 sm:px-8 md:px-20 py-10 grid 
                      grid-cols-1 sm:grid-cols-2 md:grid-cols-4 
                      gap-8">

       
        <div>
          <h2 className="text-2xl font-bold mb-6">MegaMart</h2>

          <h3 className="font-semibold mb-3">Contact Us</h3>

          <div className="flex items-center gap-2 text-sm mb-2">
            <FaWhatsapp />
            <span>WhatsApp</span>
          </div>
          <p className="text-sm mb-3">+1 202-918-2132</p>

          <div className="flex items-center gap-2 text-sm mb-2">
            <FaPhoneAlt />
            <span>Call Us</span>
          </div>
          <p className="text-sm">+1 202-918-2132</p>

          <h3 className="font-semibold mt-6 mb-3">Download App</h3>
          <div className="flex gap-1">
            <img src={appleStore} alt="App Store" className="w-25" />
            <img src={googleStore} alt="Play Store" className="w-25" />
          </div>
        </div>

        
        <div>
          <h3 className="font-semibold mb-4 border-b-2 inline-block">
            Most Popular Categories
          </h3>
          <ul className="space-y-2 text-sm">
            <li>Staples</li>
            <li>Beverages</li>
            <li>Personal Care</li>
            <li>Home Care</li>
            <li>Baby Care</li>
            <li>Vegetables & Fruits</li>
            <li>Snacks & Foods</li>
            <li>Dairy & Bakery</li>
          </ul>
        </div>

    
        <div>
          <h3 className="font-semibold mb-4 border-b-2 inline-block">
            Customer Services
          </h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Terms & Conditions</li>
            <li>FAQ</li>
            <li>Privacy Policy</li>
            <li>E-waste Policy</li>
            <li>Cancellation & Return Policy</li>
          </ul>
        </div>

      
        <div className="hidden md:flex justify-end items-center">
          <div className="w-48 h-48 rounded-full border border-white/20"></div>
        </div>
      </div>

      
      <div className="border-t border-white/20 py-4 text-center text-sm">
        © 2026 All rights reserved. Reliance Retail Ltd.
      </div>

    </footer>
  );
};

export default Footer;
