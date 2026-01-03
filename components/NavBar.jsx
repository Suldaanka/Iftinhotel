"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { ModeToggle } from "./ModeToggle";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useRouter, usePathname } from "next/navigation";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const routes = [
    { label: "Home", href: "/" },
    { label: "Rooms", href: "/#rooms" },
    { label: "Amenities", href: "/#amenities" },
    { label: "Gallery", href: "/#gallery" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/#contact" },
  ];

  // Handles click for desktop & mobile nav
  const handleNavClick = (e, href) => {
    const isHashLink = href.includes("#");
    if (isHashLink) {
      e.preventDefault();
      const id = href.split("#")[1];

      if (pathname !== "/") {
        // Navigate to homepage with hash
        router.push("/" + href);
      } else {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }
      setIsOpen(false);
    } else {
      setIsOpen(false);
    }
  };

  // Smooth scroll after navigating from another page
  useEffect(() => {
    if (pathname === "/" && window.location.hash) {
      const id = window.location.hash.replace("#", "");
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
      }, 200); // wait a bit for the page to render
    }
  }, [pathname]);

  const renderNavLinks = () =>
    routes.map((route) => (
      <motion.li
        key={route.label}
        className="font-medium"
        whileHover={{ scale: 1.05 }}
      >
        <Link
          href={route.href}
          className="hover:text-blue-500 transition-colors"
          onClick={(e) => handleNavClick(e, route.href)}
        >
          {route.label}
        </Link>
      </motion.li>
    ));

  return (
    <>
      {/* Sticky Navbar */}
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg shadow-sm"
      >
        <div className="flex flex-row justify-between items-center container mx-auto px-4 py-3">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image src="/logo.png" width={35} height={35} alt="logo" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:block">
            <nav>
              <ul className="flex gap-5 items-center">{renderNavLinks()}</ul>
            </nav>
          </div>

          {/* Mobile Dropdown */}
          {isOpen && (
            <nav className="md:hidden absolute top-full left-0 w-full backdrop-blur-lg bg-white/100 dark:bg-black/95 shadow-lg p-4 z-50">
              <ul className="flex flex-col gap-3">{renderNavLinks()}</ul>
            </nav>
          )}

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <ModeToggle />

            {/* Mobile Menu Toggle */}
            <Menu
              className="md:hidden cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
            />
          </div>
        </div>
      </motion.div>
    </>
  );
}
