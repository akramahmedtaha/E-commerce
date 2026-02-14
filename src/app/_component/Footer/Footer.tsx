import React from "react";
import { Separator } from "@/components/ui/separator";
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <div className="flex items-center gap-2 text-xl md:gap-4 w-full justify-center p-3 border-t border-2 bg-gray-600 text-white">
        <div className="flex flex-col gap-1 w-1/3">
          <span className="font-medium">Settings</span>
          <span className="text-xs text-white">
            Manage preferences
          </span>
        </div>
        <Separator orientation="vertical" />
        <div className="flex flex-col gap-3  w-1/3">
          <span className="font-medium">Account</span>
          <span className="text-white text-xs">
            Profile & security
          </span>
        </div>
        <Separator orientation="vertical" className="hidden md:block" />
        <div className="hidden flex-col gap-1 md:flex">
          <span className="font-medium">CONTACT US</span>
          <div className="flex gap-4 justify-center">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
            <FaWhatsapp />
          </div>
          

        </div>
      </div>
    </>
  );
}
