"use client";

import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface SocialIconProps {
  isLoaded: boolean;
}

export default function SocialIcons({ isLoaded }: SocialIconProps) {
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  // This effect ensures hydration is complete before rendering theme-dependent content
  useEffect(() => {
    setMounted(true);
  }, []);

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/sarvesh-jathar-04947b314/",
      logoDark: "/logos_darkMode/linkedin_darkMode.png",
      logoLight: "/logos_colored/linkedin_colored.svg",
    },
    {
      name: "GitHub",
      href: "https://github.com/sarvesh-114",
      logoDark: "/logos_darkMode/github_darkMode.png",
      logoLight: "/logos_lightMode/github_lightMode.png",
    },
    // {
    //   name: "Twitter",
    //   href: "https://twitter.com/sarveshjathar",
    //   logoDark: "/placeholder-logo.svg",
    //   logoLight: "/placeholder-logo.svg",
    // },
  ];

  return (
    <div className="flex items-center space-x-4 pt-4">
      {socialLinks.map((social, index) => (
        <Link
          key={index}
          href={social.href}
          className={`p-2 rounded-full bg-secondary/30 dark:bg-secondary/40 hover:bg-secondary/50 dark:hover:bg-secondary/60 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center animate-on-load ${
            isLoaded ? "animate-fade-in-up" : ""
          }`}
          style={{ animationDelay: `${0.8 + index * 0.1}s` }}
          aria-label={social.name}
        >
          <div className="bg-white dark:bg-gray-800 rounded-full p-1">
            {/* Only render the image after client-side hydration */}
            {mounted ? (
              <Image
                src={
                  resolvedTheme === "dark" ? social.logoDark : social.logoLight
                }
                alt={social.name}
                width={20}
                height={20}
                className="object-contain"
              />
            ) : (
              // Empty div during SSR to prevent hydration mismatch
              <div className="w-5 h-5" />
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
