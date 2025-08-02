"use client";

import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function About() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { resolvedTheme } = useTheme();

  // Function to get the appropriate logo path based on the current theme
  const getLogoPath = (software) => {
    const theme = resolvedTheme || "dark";

    if (theme === "dark") {
      // Dark mode logos
      switch (software) {
        case "Blender":
          return "/logos_darkMode/blender_darkMode.png";
        case "Maya":
          return "/logos_colored/maya__colored.png";
        case "ZBrush":
          return "/logos_darkMode/zbrush_darkMode.png";
        case "Substance Painter":
          return "/logos_darkMode/Adobe_Substance_3D_Painter_icon_darkMode.svg";
        case "Unreal Engine":
          return "/logos_darkMode/UE_darkMode.png";
        case "Marvelous Designer":
          return "/logos_colored/Marvelous-designer__colored.svg";
        case "3DS Max":
          return "/logos_colored/3Ds_colored.png";
        default:
          return "/placeholder-logo.svg";
      }
    } else {
      // Light mode logos
      switch (software) {
        case "Unreal Engine":
          return "/logos_lightMode/UE_lightMode.png";
        case "ZBrush":
          return "/logos_lightMode/Zbrush_lightMode.png";
        // For others, fallback to colored or dark mode if light mode isn't available
        case "Blender":
          return "/logos_colored/blender_colored.png";
        case "Maya":
          return "/logos_colored/maya__colored.png";
        case "Substance Painter":
          return "/logos_colored/subpainter_colored.png";
        case "Marvelous Designer":
          return "/logos_colored/Marvelous-designer__colored.svg";
        case "3DS Max":
          return "/logos_colored/3Ds_colored.png";
        default:
          return "/placeholder-logo.svg";
      }
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const tools = [
    { name: "Unreal Engine" },
    { name: "Blender" },
    { name: "Substance Painter" },
    { name: "Marvelous Designer" },
    { name: "3DS Max" },
    { name: "Maya" },
    { name: "ZBrush" },
  ];

  return (
    <div className={`min-h-screen bg-background ${isLoaded ? "loaded" : ""}`}>
      {/* Background pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 dark:opacity-30"></div>

      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background"></div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/10 dark:bg-primary/5 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-secondary/10 dark:bg-secondary/5 blur-3xl"></div>
      <div className="container mx-auto px-4 py-20">
        {/* Back Button */}
        <Link href="/">
          <Button
            variant="ghost"
            className="text-foreground hover:text-foreground transition-all ease-in-out px-4 py-2 rounded-lg border border-border/40 hover:bg-secondary/20 absolute top-8 left-8 shadow-sm hover:shadow-md"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
        <Navbar />

        {/* Hero Section */}
        <section className="relative py-20">
          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
            <div
              className={`inline-block px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-sm animate-on-load ${
                isLoaded ? "animate-fade-in-up animate-delay-100" : ""
              }`}
            >
              About Me
            </div>

            <h1
              className={`text-4xl md:text-6xl font-bold text-foreground leading-tight tracking-tight ${
                isLoaded ? "animate-fade-in-up animate-delay-300" : ""
              }`}
            >
              The <span className="text-primary">Creative Mind</span> Behind the
              Work
            </h1>
            <p
              className={`text-xl text-muted-foreground max-w-2xl mx-auto ${
                isLoaded ? "animate-fade-in-up animate-delay-500" : ""
              }`}
            >
              Hi, I'm Mihir, a 3D Artist and Digital Creator passionate about
              building immersive environments, dynamic characters, and cinematic
              animations.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto py-12">
          {/* Left Column */}
          <div
            className={`space-y-8 ${
              isLoaded ? "animate-slide-in-left animate-delay-700" : ""
            }`}
          >
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                What Drives Me
              </h2>
              <p className="text-muted-foreground">
                I've always been fascinated by the storytelling power of
                visuals. Whether it's a tranquil lavender field or a powerful
                deity character, my goal is to create experiences that evoke
                emotion and curiosity.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                Creative Approach
              </h2>
              <div className="space-y-3">
                <div className="bg-card/30 backdrop-blur-md border border-border/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300">
                  <h3 className="text-primary font-semibold">
                    Lighting & Composition
                  </h3>
                  <p className="text-muted-foreground">
                    Creating cinematic visual moods.
                  </p>
                </div>
                <div className="bg-card/30 backdrop-blur-md border border-border/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300">
                  <h3 className="text-primary font-semibold">
                    Detail-Oriented Models
                  </h3>
                  <p className="text-muted-foreground">
                    Combining technical precision with artistic expression.
                  </p>
                </div>
                <div className="bg-card/30 backdrop-blur-md border border-border/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300">
                  <h3 className="text-primary font-semibold">
                    Stylized & Realistic Aesthetics
                  </h3>
                  <p className="text-muted-foreground">
                    Depending on the project's narrative.
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div
            className={`space-y-8 ${
              isLoaded ? "animate-slide-in-right animate-delay-700" : ""
            }`}
          >
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                Tools I Use
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {tools.map((tool, index) => (
                  <div
                    key={index}
                    className="bg-card/30 backdrop-blur-md border border-border/40 rounded-lg p-4 hover:bg-secondary/20 transition-all duration-300 flex items-center space-x-3 shadow-sm hover:shadow-md"
                  >
                    <div className="bg-gray-200 dark:bg-gray-800 rounded-full p-1">
                      <Image
                        src={getLogoPath(tool.name)}
                        alt={tool.name}
                        width={32}
                        height={32}
                        className="object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/placeholder-logo.svg";
                        }}
                      />
                    </div>
                    <span className="text-foreground font-medium">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                Let's Work Together
              </h2>
              <p className="text-muted-foreground">
                I'm open to collaborations, freelance projects, and creative
                discussions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="https://www.linkedin.com/in/mihir-patil-765806198/"
                  target="_blank"
                  className="p-2 rounded-full bg-secondary/30 dark:bg-secondary/40 hover:bg-secondary/50 dark:hover:bg-secondary/60 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
                  aria-label="LinkedIn"
                >
                  <div className="bg-gray-200 dark:bg-gray-800 rounded-full p-1">
                    <Image
                      src={
                        resolvedTheme === "dark"
                          ? "/logos_darkMode/linkedin_darkMode.png"
                          : "/logos_colored/linkedin_colored.svg"
                      }
                      alt="LinkedIn"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                </Link>
                <Link
                  href="https://www.artstation.com/themihirpatil11"
                  target="_blank"
                  className="p-2 rounded-full bg-secondary/30 dark:bg-secondary/40 hover:bg-secondary/50 dark:hover:bg-secondary/60 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
                  aria-label="ArtStation"
                >
                  <div className="bg-gray-200 dark:bg-gray-800 rounded-full p-1">
                    <Image
                      src={
                        resolvedTheme === "dark"
                          ? "/logos_darkMode/artstation_darkMode.png"
                          : "/logos_colored/artstation_colored.png"
                      }
                      alt="ArtStation"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                </Link>
                <Link
                  href="https://www.instagram.com/mihirpatil_"
                  target="_blank"
                  className="p-2 rounded-full bg-secondary/30 dark:bg-secondary/40 hover:bg-secondary/50 dark:hover:bg-secondary/60 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
                  aria-label="Instagram"
                >
                  <div className="bg-gray-200 dark:bg-gray-800 rounded-full p-1">
                    <Image
                      src={
                        resolvedTheme === "dark"
                          ? "/logos_darkMode/instagram_darkMode.png"
                          : "/logos_lightMode/instagram_lightMode.png"
                      }
                      alt="Instagram"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
