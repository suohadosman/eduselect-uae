"use client";

import Link from "next/link";
import Image from "next/image";
import Logo from "../../public/logo/Logo.png";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isLoggedIn, logout } = useAuth();

  const tabs = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Schools", href: "/schools" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/">
          <Image
            src={Logo}
            alt="EduSelect UAE"
            width={150}
            height={150}
            className="cursor-pointer"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {tabs.map(tab => (
            <Link key={tab.name} href={tab.href} className="text-green-600 font-medium hover:text-green-800">
              {tab.name}
            </Link>
          ))}
        </div>

        {/* Login/Logout */}
        <div className="hidden md:flex items-center space-x-4">
          {isLoggedIn ? (
            <button
              onClick={logout}
              className="px-4 py-2 rounded-lg border border-green-600 text-green-600 hover:bg-green-50 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/auth/login"
              className="px-4 py-2 rounded-lg border border-green-600 text-green-600 hover:bg-green-50 transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)} className="text-green-600">
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden px-6 py-4 bg-white shadow-lg space-y-2">
          {tabs.map(tab => (
            <Link key={tab.name} href={tab.href} className="block text-green-600 font-medium hover:text-green-800">
              {tab.name}
            </Link>
          ))}
          {isLoggedIn ? (
            <button onClick={logout} className="block w-full text-left px-4 py-2 border border-green-600 rounded-lg text-green-600 hover:bg-green-50 transition">
              Logout
            </button>
          ) : (
            <Link href="/auth/login" className="block px-4 py-2 border border-green-600 rounded-lg text-green-600 hover:bg-green-50 transition">
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
