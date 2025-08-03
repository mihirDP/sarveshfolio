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
    // Using the existing logos from data_logo directory for both dark and light mode
    switch (software.toLowerCase()) {
      case "power bi":
        return "/logos_colored/data_logo/powerbl.png";
      case "python":
        return "/logos_colored/data_logo/python.png";
      case "excel":
        return "/logos_colored/data_logo/excel.png";
      case "mysql":
        return "/logos_colored/data_logo/mysql.png";
      case "pandas":
        return "/logos_colored/data_logo/pandas.png";
      case "r":
        return "/logos_colored/data_logo/r.png";
      case "tableau":
        return "/logos_colored/data_logo/tableau.svg";
      default:
        return "/placeholder-logo.svg";
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const tools = [
    { name: "Power BI" },
    { name: "Python" },
    { name: "Excel" },
    { name: "MySQL" },
    { name: "Pandas" },
    { name: "R" },
    { name: "Tableau" },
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
              The <span className="text-primary">Analytical Mind</span> Behind
              the Work
            </h1>
            <p
              className={`text-xl text-muted-foreground max-w-2xl mx-auto ${
                isLoaded ? "animate-fade-in-up animate-delay-500" : ""
              }`}
            >
              Hi, I'm Sarvesh, a Data Analyst passionate about transforming
              complex data into actionable insights, creating interactive
              dashboards, and driving data-informed business decisions.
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
                I've always been fascinated by the storytelling power of data.
                Whether it's uncovering customer behavior patterns or
                identifying business trends, my goal is to create insights that
                drive meaningful decisions and business growth.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                Creative Approach
              </h2>
              <div className="space-y-3">
                <div className="bg-card/30 backdrop-blur-md border border-border/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300">
                  <h3 className="text-primary font-semibold">
                    Data Visualization
                  </h3>
                  <p className="text-muted-foreground">
                    Creating insightful dashboards and reports.
                  </p>
                </div>
                <div className="bg-card/30 backdrop-blur-md border border-border/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300">
                  <h3 className="text-primary font-semibold">
                    Statistical Analysis
                  </h3>
                  <p className="text-muted-foreground">
                    Combining technical precision with business insights.
                  </p>
                </div>
                <div className="bg-card/30 backdrop-blur-md border border-border/40 rounded-lg p-4 shadow-sm hover:shadow-md transition-all duration-300">
                  <h3 className="text-primary font-semibold">
                    Predictive Modeling
                  </h3>
                  <p className="text-muted-foreground">
                    Forecasting trends and outcomes for better decision-making.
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
                I'm open to collaborations, data analysis projects, and
                professional discussions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="https://www.linkedin.com/in/sarvesh-jathar-04947b314/"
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
                  href="https://github.com/sarvesh-114"
                  target="_blank"
                  className="p-2 rounded-full bg-secondary/30 dark:bg-secondary/40 hover:bg-secondary/50 dark:hover:bg-secondary/60 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
                  aria-label="GitHub"
                >
                  <div className="bg-gray-200 dark:bg-gray-800 rounded-full p-1">
                    <Image
                      src={
                        resolvedTheme === "dark"
                          ? "/logos_darkMode/github_darkMode.png"
                          : "/logos_lightMode/github_lightMode.png"
                      }
                      alt="GitHub"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                </Link>
                {/* <Link
                  href="https://twitter.com/sarveshjathar"
                  target="_blank"
                  className="p-2 rounded-full bg-secondary/30 dark:bg-secondary/40 hover:bg-secondary/50 dark:hover:bg-secondary/60 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center"
                  aria-label="Twitter"
                >
                  <div className="bg-gray-200 dark:bg-gray-800 rounded-full p-1">
                    <Image
                      src={
                        resolvedTheme === "dark"
                          ? "/logos_darkMode/twitter_darkMode.png"
                          : "/logos_lightMode/twitter_lightMode.png"
                      }
                      alt="Twitter"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                </Link> */}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
