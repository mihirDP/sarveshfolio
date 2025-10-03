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

  // Timeline filter and sort state
  const [timelineFilter, setTimelineFilter] = useState<"All" | "Work" | "Education" | "Certifications">("All");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  // Function to get the appropriate logo path based on the current theme
  const getLogoPath = (software: string) => {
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

  // Helper: extract year from start date string
  const getYearFromStart = (start: string) => {
    // Assumes start is like "Jan 2020" or "2020"
    return start.split(" ").pop() || start;
  };

  // Timeline data based on actual profile information
  const timelineData = [
    // Work Experience
    {
      category: "Work",
      title: "Data Analyst Intern",
      org: "Ai Variant",
      start: "Sep 2025",
      end: "Present",
      location: "Bengaluru, Karnataka, India",
      type: "Internship",
      mode: "Remote",
      description: "Designed SQL database schema (350K+ rows), optimized ETL workflows, and performed advanced SQL queries (joins, aggregations, window functions) to deliver actionable insights and improve reporting efficiency. Performed Exploratory Data Analysis in Excel and built dashboard that derives data driven insights and solution leads to organization's growth.",
    },
    {
      category: "Work",
      title: "Data Science and Analytics Intern",
      org: "Future Interns",
      start: "Jul 2025",
      end: "Aug 2025",
      location: "Remote",
      type: "Internship",
      mode: "Remote",
      description: "Helped me get this job - LinkedIn connection assisted in securing this position.",
    },
    
    // Education
    {
      category: "Education",
      title: "Bachelor's degree, Computer Science",
      org: "Late Shri. Bhaskar Waman Thakur Charitable Trust VIVA",
      start: "Aug 2022",
      end: "Apr 2025",
      location: "India",
      type: "Full-time",
      description: "Grade: 7.85 CGPA. Focused on computer science fundamentals with emphasis on data structures, algorithms, and programming.",
    },
    {
      category: "Education",
      title: "HSC, Computer Science",
      org: "Utkarsha Vidyalaya",
      start: "Jun 2020",
      end: "Jun 2022",
      location: "India",
      type: "Full-time",
      description: "Grade: A. Higher Secondary Certificate in Computer Science with excellent academic performance.",
    },
    
    // Certifications
    {
      category: "Certifications",
      title: "Data Analyst",
      org: "ExcelR",
      start: "Sep 2025",
      credentialId: "DA-2025-001",
      description: "Comprehensive certification covering data analysis techniques, statistical methods, and business intelligence tools.",
    },
    {
      category: "Certifications",
      title: "SQL Basics",
      org: "HackerRank",
      start: "Sep 2025",
      credentialId: "SQL-HR-2025",
      description: "Validated proficiency in SQL fundamentals including queries, joins, aggregations, and database operations.",
    },
    {
      category: "Certifications",
      title: "Python for Scientific Research",
      org: "Udemy",
      start: "Jul 2025",
      credentialId: "UC-PYTHON-SCI-2025",
      description: "Advanced Python programming for scientific computing, data analysis, and research applications using libraries like NumPy, Pandas, and SciPy.",
    },
    {
      category: "Certifications",
      title: "R Programming: R Programming Language Beginners to Pro",
      org: "Udemy",
      start: "Jul 2025",
      credentialId: "UC-R-PROG-2025",
      description: "Comprehensive R programming course covering statistical analysis, data visualization, and advanced R programming techniques.",
    },
    {
      category: "Certifications",
      title: "The Complete JavaScript Course 2025",
      org: "Udemy",
      start: "Jun 2025",
      credentialId: "UC-JS-2025",
      description: "Modern JavaScript development including ES6+, DOM manipulation, asynchronous programming, and web development fundamentals.",
    },
  ];

  // Filter and sort timeline
  const filteredTimeline = timelineData
    .filter((item) => timelineFilter === "All" || item.category === timelineFilter)
    .sort((a, b) => {
      const yearA = parseInt(getYearFromStart(a.start), 10);
      const yearB = parseInt(getYearFromStart(b.start), 10);
      return sortOrder === "asc" ? yearA - yearB : yearB - yearA;
    });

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
              </div>
            </section>
          </div>
        </div>

        {/* Timeline Section */}
        <section
          className={`relative py-16 ${
            isLoaded ? "animate-fade-in-up animate-delay-900" : ""
          }`}
        >
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                My Journey
              </h2>
              <p className="text-muted-foreground text-base">
                Key milestones across work, education and certifications
              </p>
            </div>

            {/* Controls */}
            <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
              {["All", "Work", "Education", "Certifications"].map((f) => (
                <Button
                  key={f}
                  size="sm"
                  variant={timelineFilter === f ? "default" : "outline"}
                  className="rounded-full shadow-sm"
                  onClick={() => setTimelineFilter(f as typeof timelineFilter)}
                >
                  {f}
                </Button>
              ))}
              <Button
                size="sm"
                variant="outline"
                className="rounded-full shadow-sm"
                onClick={() => setSortOrder((p) => (p === "asc" ? "desc" : "asc"))}
                aria-label="Toggle sort order"
              >
                {sortOrder === "asc" ? "Oldest → Newest" : "Newest → Oldest"}
              </Button>
            </div>

            {/* Desktop & Tablet: Vertical Timeline */}
            <div className="hidden sm:block">
              <div className="relative">
                {/* Central Line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary to-primary/50"></div>

                <div className="space-y-12">
                  {filteredTimeline.map((item, index) => {
                    const year = getYearFromStart(item.start);
                    const isLeft = index % 2 === 0;

                    // Category colors
                    const categoryColors = {
                      Work: "bg-blue-500/20 border-blue-500/40 text-blue-600 dark:text-blue-400",
                      Education: "bg-purple-500/20 border-purple-500/40 text-purple-600 dark:text-purple-400",
                      Certifications: "bg-green-500/20 border-green-500/40 text-green-600 dark:text-green-400",
                    };

                    return (
                      <div
                        key={index}
                        className={`relative flex items-center ${
                          isLeft ? "md:flex-row" : "md:flex-row-reverse"
                        }`}
                      >
                        {/* Timeline Dot */}
                        <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                          <div className={`w-4 h-4 rounded-full bg-primary ring-4 ring-background shadow-lg ${categoryColors[item.category as keyof typeof categoryColors] || ''}`}></div>
                        </div>

                        {/* Year Badge */}
                        <div className="absolute left-8 md:left-1/2 -translate-x-1/2 -translate-y-10 z-10">
                          <Badge className="bg-background/95 backdrop-blur-sm border-primary/30 shadow-md">
                            {year}
                          </Badge>
                        </div>

                        {/* Content Card */}
                        <div className={`w-full md:w-[calc(50%-3rem)] ml-20 md:ml-0 ${isLeft ? "md:pr-12" : "md:pl-12"}`}>
                          <Card className="bg-card/50 backdrop-blur-md border-border/60 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                            <CardContent className="p-6">
                              {/* Header */}
                              <div className="flex items-start justify-between mb-3">
                                <Badge 
                                  variant="outline" 
                                  className={`${categoryColors[item.category as keyof typeof categoryColors] || ''} font-medium`}
                                >
                                  {item.category}
                                </Badge>
                                <span className="text-xs font-medium text-muted-foreground bg-secondary/30 px-2 py-1 rounded">
                                  {item.start}
                                  {item.end ? ` — ${item.end}` : ""}
                                </span>
                              </div>

                              {/* Title & Organization */}
                              <h3 className="text-lg font-bold text-foreground mb-1 leading-tight">
                                {item.title}
                              </h3>
                              <p className="text-sm font-medium text-primary/90 mb-3">
                                {item.org}
                              </p>

                              {/* Details */}
                              <div className="space-y-2 text-sm text-muted-foreground">
                                {item.location && (
                                  <p className="flex items-start">
                                    <span className="mr-2">📍</span>
                                    <span>{item.location}</span>
                                  </p>
                                )}
                                {item.type && (
                                  <p className="flex items-start">
                                    <span className="mr-2">💼</span>
                                    <span>
                                      {item.type}
                                      {item.mode ? ` · ${item.mode}` : ""}
                                    </span>
                                  </p>
                                )}
                                {item.credentialId && (
                                  <p className="flex items-start">
                                    <span className="mr-2">🎓</span>
                                    <span className="break-all">ID: {item.credentialId}</span>
                                  </p>
                                )}
                                {item.description && (
                                  <p className="mt-3 pt-3 border-t border-border/50 text-foreground/80 leading-relaxed">
                                    {item.description}
                                  </p>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile: Simplified Vertical Timeline */}
            <div className="sm:hidden">
              <div className="relative">
                {/* Left Line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary to-primary/50"></div>

                <div className="space-y-8">
                  {filteredTimeline.map((item, index) => {
                    const year = getYearFromStart(item.start);

                    // Category colors
                    const categoryColors = {
                      Work: "bg-blue-500/20 border-blue-500/40 text-blue-600 dark:text-blue-400",
                      Education: "bg-purple-500/20 border-purple-500/40 text-purple-600 dark:text-purple-400",
                      Certifications: "bg-green-500/20 border-green-500/40 text-green-600 dark:text-green-400",
                    };

                    return (
                      <div key={index} className="relative pl-12">
                        {/* Timeline Dot */}
                        <div className="absolute left-4 -translate-x-1/2 top-6">
                          <div className={`w-3 h-3 rounded-full bg-primary ring-4 ring-background shadow-lg ${categoryColors[item.category as keyof typeof categoryColors] || ''}`}></div>
                        </div>

                        {/* Content Card */}
                        <Card className="bg-card/50 backdrop-blur-md border-border/60 shadow-lg">
                          <CardContent className="p-4">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-2">
                              <Badge 
                                variant="outline" 
                                className={`${categoryColors[item.category as keyof typeof categoryColors] || ''} text-xs font-medium`}
                              >
                                {item.category}
                              </Badge>
                              <Badge className="bg-background/95 backdrop-blur-sm border-primary/30 text-xs">
                                {year}
                              </Badge>
                            </div>

                            <span className="text-xs font-medium text-muted-foreground block mb-2">
                              {item.start}
                              {item.end ? ` — ${item.end}` : ""}
                            </span>

                            {/* Title & Organization */}
                            <h3 className="text-base font-bold text-foreground mb-1 leading-tight">
                              {item.title}
                            </h3>
                            <p className="text-sm font-medium text-primary/90 mb-3">
                              {item.org}
                            </p>

                            {/* Details */}
                            <div className="space-y-2 text-xs text-muted-foreground">
                              {item.location && (
                                <p className="flex items-start">
                                  <span className="mr-2">📍</span>
                                  <span>{item.location}</span>
                                </p>
                              )}
                              {item.type && (
                                <p className="flex items-start">
                                  <span className="mr-2">💼</span>
                                  <span>
                                    {item.type}
                                    {item.mode ? ` · ${item.mode}` : ""}
                                  </span>
                                </p>
                              )}
                              {item.credentialId && (
                                <p className="flex items-start">
                                  <span className="mr-2">🎓</span>
                                  <span className="break-all">ID: {item.credentialId}</span>
                                </p>
                              )}
                              {item.description && (
                                <p className="mt-2 pt-2 border-t border-border/50 text-foreground/80 leading-relaxed">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
