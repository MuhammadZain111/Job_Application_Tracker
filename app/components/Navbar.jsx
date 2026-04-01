"use client";
import { useState } from "react";
import Link from "next/link";



export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
       
          <Link href="/" className="text-xl font-bold text-blue-600">
            Job Tracker 
          </Link>

      
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="hover:text-blue-500">Home</Link>
            <Link href="/about" className="hover:text-blue-500">About</Link>
            <Link href="/services" className="hover:text-blue-500">Services</Link>
            <Link href="/contact" className="hover:text-blue-500">Contact</Link>
            <Link className="" href="/auth/signup"> SignUp </Link>
            <Link className="" href="/auth/login"> Sign In </Link>

          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            {open ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 space-y-2 bg-white shadow">
          <Link href="/" className="block py-2">Home</Link>
          <Link href="/about" className="block py-2">About</Link>
          <Link href="/services" className="block py-2">Services</Link>
          <Link href="/contact" className="block py-2">Contact</Link>
        </div>
      )}
    </nav>
  );
}