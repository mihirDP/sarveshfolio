"use client";

import { Menu, X, Download } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const navItems = [
  // { name: "Home", href: "/" },
  // { name: "Expertise", href: "#expertise" },
  // { name: "Tools", href: "#tools" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Resume", type: "dropdown" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("/");

  // Update active item based on current path when component mounts
  useEffect(() => {
    if (typeof window !== "undefined") {
      setActiveItem(window.location.pathname);
    }
  }, []);

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-[90%] md:w-auto bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-full px-4 py-2 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
      {/* Logo */}
      <Link href="/" className="flex items-center space-x-2 px-2 group">
        <div className="text-gray-800 dark:text-white text-lg font-bold tracking-wide">
          MIHIR
        </div>
      </Link>

      {/* Desktop Navigation */}
      <ul className="hidden md:flex space-x-2">
        {navItems.map((item, index) => (
          <li key={index}>
            {item.type === "dropdown" ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-all duration-300 px-4 py-1.5 text-sm font-medium"
                  >
                    {item.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="center">
                  <DropdownMenuItem asChild>
                    <Link
                      href="/Resume/Mihir_Patil_3D_Environment_Artist.pdf"
                      target="_blank"
                      className="flex items-center"
                    >
                      <Download className="mr-2 h-4 w-4" />
                      Download Resume
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href={item.href}>
                <Button
                  variant={activeItem === item.href ? "glass" : "ghost"}
                  className={cn(
                    "text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-all duration-300 px-4 py-1.5 text-sm font-medium",
                    activeItem === item.href &&
                      "text-gray-900 dark:text-white bg-primary/10 dark:bg-primary/20 border border-primary/20 shadow-[0_0_10px_rgba(0,0,0,0.06)] dark:shadow-[0_0_10px_rgba(0,0,0,0.15)]"
                  )}
                  onClick={() => setActiveItem(item.href)}
                >
                  {item.name}
                </Button>
              </Link>
            )}
          </li>
        ))}
      </ul>

      {/* Right side controls */}
      <div className="flex items-center space-x-3">
        <ThemeToggle />

        {/* Mobile menu button */}
        <Button
          onClick={() => setOpen(!open)}
          variant="outline"
          size="icon"
          className="md:hidden text-gray-800 dark:text-white bg-white/80 dark:bg-gray-800/80 border-gray-200 dark:border-gray-700 focus:outline-none transition-all duration-300 hover:shadow-[0_4px_12px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)]"
        >
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <ul className="absolute top-full mt-3 left-0 right-0 bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-[var(--radius)] p-4 space-y-2 md:hidden shadow-[0_4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] animate-fade-in-up">
          {navItems.map((item, index) => (
            <li key={index}>
              {item.type === "dropdown" ? (
                <Link
                  href="/Resume/Mihir_Patil_3D_Environment_Artist.pdf"
                  target="_blank"
                  className={cn(
                    "flex items-center px-4 py-2.5 rounded-[var(--radius)] text-gray-700 dark:text-gray-200 text-sm font-medium hover:text-gray-900 dark:hover:text-white hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300"
                  )}
                  onClick={() => {
                    setOpen(false);
                  }}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </Link>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "block px-4 py-2.5 rounded-[var(--radius)] text-gray-700 dark:text-gray-200 text-sm font-medium hover:text-gray-900 dark:hover:text-white hover:bg-primary/5 dark:hover:bg-primary/10 transition-all duration-300",
                    activeItem === item.href &&
                      "bg-primary/10 dark:bg-primary/20 border border-primary/20 text-gray-900 dark:text-white shadow-[0_0_10px_rgba(0,0,0,0.06)] dark:shadow-[0_0_10px_rgba(0,0,0,0.15)]"
                  )}
                  onClick={() => {
                    setOpen(false);
                    setActiveItem(item.href);
                  }}
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
