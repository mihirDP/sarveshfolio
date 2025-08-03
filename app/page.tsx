"use client";
import { Navbar } from "@/components/Navbar";
import ProjectCarousal from "@/components/ProjectCarousal";
import SocialIcons from "@/components/SocialIcons";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  Award,
  CircleFadingPlus,
  CuboidIcon as Cube,
  Mail,
  MapPin,
  Play,
  Target,
  Grid,
  Layers,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  // This effect ensures hydration is complete before rendering theme-dependent content
  useEffect(() => {
    setMounted(true);
  }, []);

  // Function to get the appropriate logo path based on the current theme
  const getLogoPath = (software) => {
    // Data Analysis Tools - use the same path regardless of theme
    switch (software) {
      case "Python":
        return "/logos_colored/data_logo/python.png";
      case "Power BI":
        return "/logos_colored/data_logo/powerbl.png";
      case "MySQL":
        return "/logos_colored/data_logo/mysql.png";
      case "Excel":
        return "/logos_colored/data_logo/excel.png";
      case "Tableau":
        return "/logos_colored/data_logo/tableau.svg";
      case "Pandas":
        return "/logos_colored/data_logo/pandas.png";
      case "R":
        return "/logos_colored/data_logo/r.png";
      default:
        return "/placeholder-logo.svg";
    }
  };

  useEffect(() => {
    // Trigger animations after component mounts
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className={isLoaded ? "loaded" : ""}>
        <Navbar />
        <div className="min-h-screen bg-background">
          {/* Hero Section */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
            {/* Background pattern */}
            <div className="absolute inset-0 bg-grid-pattern opacity-20 dark:opacity-30"></div>

            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background"></div>

            {/* Decorative elements */}
            <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary/10 dark:bg-primary/5 blur-3xl"></div>
            <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-secondary/10 dark:bg-secondary/5 blur-3xl"></div>

            <div className="container mx-auto relative z-10 max-w-7xl">
              {/* Desktop Layout: 3-column grid */}
              <div className="hidden lg:grid lg:grid-cols-[1fr_1fr] items-center gap-12 xl:gap-16">
                {/* Left Column: Content */}
                <div className="space-y-8 text-left">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary text-sm font-medium mb-2 shadow-sm relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent">
                    Data Analyst & Visualization Expert
                  </div>

                  <h1
                    className={`text-4xl xl:text-5xl 2xl:text-6xl font-bold text-foreground leading-tight tracking-tight animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-300" : ""
                    }`}
                  >
                    I transform <span className="text-primary">data</span> into
                    actionable insights.
                  </h1>

                  <p
                    className={`text-lg xl:text-xl text-muted-foreground max-w-xl animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-500" : ""
                    }`}
                  >
                    Turning complex datasets into clear, impactful
                    visualizations and business intelligence solutions with a
                    focus on accuracy and strategic decision-making.
                  </p>

                  <div
                    className={`flex items-center gap-4 animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-700" : ""
                    }`}
                  >
                    <Button
                      size="lg"
                      onClick={() => (window.location.href = "/projects")}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground border-0 group text-base px-6 py-3 rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_6px_16px_rgba(0,0,0,0.3)] hover:scale-[0.98] transition-all duration-200"
                    >
                      View Projects
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    <Link
                      href="/contact"
                      className="text-foreground/80 hover:text-foreground transition-colors"
                    >
                      Contact Me
                    </Link>
                  </div>

                  {/* Social Icons - Moved to left column */}
                  <SocialIcons isLoaded={isLoaded} />
                </div>

                {/* Right Column: Image */}
                <div className="relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-secondary/20 dark:from-primary/10 dark:to-secondary/10 rounded-2xl blur opacity-70 dark:opacity-50"></div>
                  <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/30 p-2 shadow-[0_4px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                      <Image
                        src="/gigachad.jpg"
                        alt="Professional Portrait"
                        width={800}
                        height={600}
                        priority
                        className="object-cover w-full h-full transition-all duration-500 ease-out hover:scale-105"
                      />
                    </div>

                    {/* Image overlay with stats */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="px-3 py-1.5 rounded-lg bg-background/90 dark:bg-background/80 backdrop-blur-sm text-xs font-medium border border-border/40 shadow-sm">
                        Data Analyst
                      </div>

                      <div className="px-3 py-1.5 rounded-lg bg-background/90 dark:bg-background/80 backdrop-blur-sm text-xs font-medium border border-border/40 flex items-center gap-1.5 shadow-sm">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        Open to Work
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile & Tablet Layout: stacked content */}
              <div className="lg:hidden flex flex-col items-center space-y-8 sm:space-y-12 text-center">
                {/* Profile Image */}
                <div className="relative w-full max-w-sm mx-auto">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-secondary/20 dark:from-primary/10 dark:to-secondary/10 rounded-2xl blur opacity-70 dark:opacity-50"></div>
                  <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/30 p-2 shadow-[0_4px_16px_rgba(0,0,0,0.06)] dark:shadow-[0_4px_16px_rgba(0,0,0,0.15)]">
                    <div
                      className={`aspect-[4/3] w-full overflow-hidden rounded-xl animate-on-load ${
                        isLoaded ? "animate-fade-in-up animate-delay-400" : ""
                      }`}
                    >
                      <Image
                        src="/gigachad.jpg"
                        alt="Professional Portrait"
                        width={400}
                        height={300}
                        className="object-cover w-full h-full transition-all duration-500 ease-out hover:scale-105"
                      />
                    </div>

                    {/* Image overlay with stats */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="px-3 py-1.5 rounded-lg bg-background/90 dark:bg-background/80 backdrop-blur-sm text-xs font-medium border border-border/40 shadow-sm">
                        Data Analyst
                      </div>

                      <div className="px-3 py-1.5 rounded-lg bg-background/90 dark:bg-background/80 backdrop-blur-sm text-xs font-medium border border-border/40 flex items-center gap-1.5 shadow-sm">
                        <Sparkles className="h-3.5 w-3.5 text-primary" />
                        Open to Work
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6 max-w-4xl">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary text-sm font-medium shadow-sm">
                    Data Analyst & Visualization Expert
                  </div>

                  <h1
                    className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight tracking-tight animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-300" : ""
                    }`}
                  >
                    I transform <span className="text-primary">data</span> into
                    actionable insights.
                  </h1>

                  <p
                    className={`text-base sm:text-lg md:text-xl text-muted-foreground animate-on-load px-4 ${
                      isLoaded ? "animate-fade-in-up animate-delay-500" : ""
                    }`}
                  >
                    Turning complex datasets into clear, impactful
                    visualizations and business intelligence solutions with a
                    focus on accuracy and strategic decision-making.
                  </p>

                  <div
                    className={`flex flex-col sm:flex-row items-center justify-center gap-4 animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-700" : ""
                    }`}
                  >
                    <Button
                      size="lg"
                      onClick={() => (window.location.href = "/projects")}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground border-0 group text-base px-6 py-3 rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_6px_16px_rgba(0,0,0,0.3)] w-full sm:w-auto"
                    >
                      View Projects
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    <Link
                      href="/contact"
                      className="text-foreground/80 hover:text-foreground transition-colors w-full sm:w-auto text-center sm:text-left py-2"
                    >
                      Contact Me
                    </Link>
                  </div>
                </div>

                {/* Social Icons */}
                <div className="flex space-x-4">
                  {[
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
                    //   name: "ArtStation",
                    //   href: "https://www.artstation.com/themihirpatil11",
                    //   logoDark: "/logos_darkMode/artstation_darkMode.png",
                    //   logoLight: "/logos_colored/artstation_colored.png",
                    // },
                    // {
                    //   name: "Behance",
                    //   href: "https://www.behance.net/mihirpatil8",
                    //   logoDark: "/logos_darkMode/behance_darkMode.png",
                    //   logoLight: "/logos_colored/behance_colored.png",
                    // },
                  ].map((social, index) => (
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
                        <Image
                          src={
                            resolvedTheme === "dark"
                              ? social.logoDark
                              : social.logoLight
                          }
                          alt={social.name}
                          width={20}
                          height={20}
                          className="object-contain"
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Expertise Cards */}
          <section className="py-16 md:py-24 bg-background">
            <div className="container mx-auto px-4 max-w-7xl">
              <div className="flex flex-col items-center mb-12">
                <div
                  className={`inline-block px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-sm animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-100" : ""
                  }`}
                >
                  What I Do
                </div>

                <h2
                  className={`text-3xl md:text-4xl font-bold text-foreground mb-4 text-center animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-200" : ""
                  }`}
                >
                  My <span className="text-primary">Expertise</span>
                </h2>

                <p
                  className={`text-muted-foreground text-center max-w-2xl animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-300" : ""
                  }`}
                >
                  Specialized skills in transforming complex data into
                  actionable insights with a focus on business intelligence and
                  data visualization
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
                {[
                  {
                    icon: <Layers className="h-6 w-6" />,
                    title: "Data Visualization",
                    description:
                      "Creating insightful dashboards and interactive reports that tell compelling data stories",
                  },
                  {
                    icon: <Target className="h-6 w-6" />,
                    title: "Business Intelligence",
                    description:
                      "Transforming raw data into strategic insights for informed decision-making",
                  },
                  {
                    icon: <Cube className="h-6 w-6" />,
                    title: "Data Analysis",
                    description:
                      "Uncovering patterns and trends through statistical analysis and modeling",
                  },
                  {
                    icon: <Grid className="h-6 w-6" />,
                    title: "Database Management",
                    description:
                      "Designing and optimizing databases for efficient data storage and retrieval",
                  },
                ].map((item, index) => (
                  <Card
                    key={index}
                    className={`border border-primary/20 bg-gray-200  dark:bg-gray-800 hover:bg-card/50 hover:border-primary/30 hover:shadow-[0_8px_16px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_8px_16px_rgba(0,0,0,0.2)] transition-all duration-300 animate-on-load ${
                      isLoaded ? "animate-fade-in-up" : ""
                    }`}
                    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                  >
                    <CardContent className="p-6 flex flex-col space-y-4">
                      <div className="p-2.5 rounded-lg bg-primary/10 dark:bg-primary/20 border border-primary/20 w-fit shadow-sm">
                        <div className="text-primary">{item.icon}</div>
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground font-medium">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Software & Tools */}
          <section className="py-16 md:py-24 bg-background/50 dark:bg-background/30">
            <div className="container mx-auto px-4 max-w-7xl">
              <div className="flex flex-col items-center mb-12">
                <div
                  className={`inline-block px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-sm animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-100" : ""
                  }`}
                >
                  My Toolkit
                </div>

                <h2
                  className={`text-3xl md:text-4xl font-bold text-foreground mb-4 text-center animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-200" : ""
                  }`}
                >
                  Software & <span className="text-primary">Tools</span>
                </h2>

                <p
                  className={`text-muted-foreground text-center max-w-2xl animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-300" : ""
                  }`}
                >
                  Professional tools I use to analyze data and create impactful
                  visualizations
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4 sm:gap-6 max-w-6xl mx-auto">
                {[
                  {
                    name: "Python",
                    logoDark: "/logos_colored/data_logo/python.png",
                    logoLight: "/logos_colored/data_logo/python.png",
                  },
                  {
                    name: "Power BI",
                    logoDark: "/logos_colored/data_logo/powerbl.png",
                    logoLight: "/logos_colored/data_logo/powerbl.png",
                  },
                  {
                    name: "MySQL",
                    logoDark: "/logos_colored/data_logo/mysql.png",
                    logoLight: "/logos_colored/data_logo/mysql.png",
                  },
                  {
                    name: "Excel",
                    logoDark: "/logos_colored/data_logo/excel.png",
                    logoLight: "/logos_colored/data_logo/excel.png",
                  },
                  {
                    name: "Tableau",
                    logoDark: "/logos_colored/data_logo/tableau.svg",
                    logoLight: "/logos_colored/data_logo/tableau.svg",
                  },
                  {
                    name: "Pandas",
                    logoDark: "/logos_colored/data_logo/pandas.png",
                    logoLight: "/logos_colored/data_logo/pandas.png",
                  },
                  {
                    name: "R",
                    logoDark: "/logos_colored/data_logo/r.png",
                    logoLight: "/logos_colored/data_logo/r.png",
                  },
                ].map((tool, index) => (
                  <div
                    key={index}
                    className={`group relative flex flex-col items-center space-y-3 animate-on-load ${
                      isLoaded ? "animate-fade-in-up" : ""
                    }`}
                    style={{ animationDelay: `${0.4 + index * 0.1}s` }}
                  >
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white dark:bg-gray-800 border border-border/40 flex items-center justify-center p-4 group-hover:border-secondary/40 group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:group-hover:shadow-[0_4px_12px_rgba(0,0,0,0.2)] transition-all duration-300">
                      <Image
                        src={getLogoPath(tool.name)}
                        alt={tool.name}
                        width={48}
                        height={48}
                        className="object-contain max-w-full max-h-full"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/placeholder-logo.svg";
                        }}
                      />
                    </div>
                    <span className="text-foreground font-medium text-sm">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* About Me */}
          <section className="py-16 sm:py-20 bg-background/50 dark:bg-background/30 px-4 sm:px-6 lg:px-8">
            <div className="h-px w-[300px] sm:w-[400px] md:w-[500px] bg-primary/20 dark:bg-primary/30 backdrop-blur-sm mb-12 sm:mb-20 mx-auto" />
            <div className="container mx-auto">
              <div className="flex flex-col items-center mb-12">
                <div
                  className={`inline-block px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-sm animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-100" : ""
                  }`}
                >
                  Get to Know Me
                </div>

                <h2
                  className={`text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-center animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-200" : ""
                  }`}
                >
                  About <span className="text-primary">Me</span>
                </h2>

                <p
                  className={`text-muted-foreground text-center max-w-2xl mb-8 animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-300" : ""
                  }`}
                >
                  A passionate Data Analyst with a focus on transforming complex
                  data into actionable business insights
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 max-w-6xl mx-auto">
                <div
                  className={`space-y-4 sm:space-y-6 animate-on-load ${
                    isLoaded ? "animate-slide-in-left animate-delay-400" : ""
                  }`}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-1 bg-primary rounded-full"></div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
                      My Journey
                    </h3>
                  </div>
                  <div className="text-muted-foreground space-y-3 sm:space-y-4 text-sm sm:text-base">
                    <p>
                      With a strong foundation in data analysis and
                      visualization, I've worked on diverse projects across
                      multiple domains including sales analytics, customer
                      behavior analysis, and predictive modeling. My experience
                      spans from data cleaning and transformation to creating
                      interactive dashboards that drive business decisions.
                    </p>
                    <p>
                      My passion for uncovering insights from data drives me to
                      constantly improve my analytical skills and stay updated
                      with the latest tools and techniques. I believe that
                      effective data analysis combines technical expertise with
                      business acumen and clear communication.
                    </p>
                    <p>
                      When I'm not analyzing data, you'll find me exploring new
                      visualization techniques, learning about machine learning
                      algorithms, and participating in data science communities
                      and hackathons.
                    </p>
                  </div>
                </div>

                <div
                  className={`space-y-4 sm:space-y-6 animate-on-load ${
                    isLoaded ? "animate-slide-in-right animate-delay-400" : ""
                  }`}
                >
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-8 w-1 bg-primary rounded-full"></div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
                      Skills & Achievements
                    </h3>
                  </div>
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-border/40 bg-card/20 dark:bg-card/10 shadow-sm">
                      <Award className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground/80 text-sm sm:text-base">
                        Proficient in data cleaning and transformation
                        techniques
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-border/40 bg-card/20 dark:bg-card/10 shadow-sm">
                      <Target className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground/80 text-sm sm:text-base">
                        Experienced in creating interactive dashboards and
                        reports
                      </span>
                    </div>
                    <div className="flex items-center gap-3 p-3 rounded-lg border border-border/40 bg-card/20 dark:bg-card/10 shadow-sm">
                      <CircleFadingPlus className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                      <span className="text-foreground/80 text-sm sm:text-base">
                        Skilled in statistical analysis and predictive modeling
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-1 bg-primary rounded-full"></div>
                        <h4 className="text-base sm:text-lg font-medium text-foreground">
                          Core Competencies
                        </h4>
                      </div>

                      <div className="flex flex-wrap gap-2 pl-3">
                        {[
                          "Data Visualization",
                          "Statistical Analysis",
                          "SQL & Database Design",
                          "Python Programming",
                          "Dashboard Creation",
                          "ETL Processes",
                          "Machine Learning",
                          "Business Intelligence",
                          "Data Storytelling",
                        ].map((skill, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className={`bg-primary/0 dark:bg-primary/20 text-primary border-primary/20 border hover:bg-primary/20 dark:hover:bg-primary/30 text-xs sm:text-sm shadow-sm animate-on-load ${
                              isLoaded ? "animate-fade-in" : ""
                            }`}
                            style={{ animationDelay: `${0.8 + index * 0.1}s` }}
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Showcase */}
          <section className="py-16 md:py-24 bg-background dark:bg-background/80">
            <div className="container mx-auto px-4 max-w-7xl">
              <div className="flex flex-col items-center mb-12">
                <div
                  className={`inline-block px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-sm animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-100" : ""
                  }`}
                >
                  Data Analysis Portfolio
                </div>

                <h2
                  className={`text-3xl md:text-4xl font-bold text-foreground mb-4 text-center animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-200" : ""
                  }`}
                >
                  Analytics <span className="text-primary">Projects</span>
                </h2>

                <p
                  className={`text-muted-foreground text-center max-w-2xl mb-8 animate-on-load ${
                    isLoaded ? "animate-fade-in-up animate-delay-300" : ""
                  }`}
                >
                  Explore my latest data visualization and business intelligence
                  work
                </p>
              </div>

              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/5 via-primary/10 to-secondary/5 dark:from-primary/10 dark:via-primary/15 dark:to-secondary/10 rounded-xl blur-xl opacity-50 dark:opacity-70"></div>
                <div className="relative">
                  <ProjectCarousal
                    title="Featured Projects"
                    subtitle="Explore my latest work"
                    autoScroll={true}
                    autoScrollInterval={5000}
                    maxProjects={6}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section className="py-16 sm:py-20 bg-background/50 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">
              <div className="max-w-3xl mx-auto bg-card/30 dark:bg-card/20 border border-border/40 rounded-2xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10 rounded-2xl blur-xl opacity-50 dark:opacity-70 -z-10"></div>

                <div className="relative z-10 text-center">
                  <div
                    className={`inline-block px-3 py-1 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 text-primary text-sm font-medium mb-4 shadow-sm animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-100" : ""
                    }`}
                  >
                    Get in Touch
                  </div>

                  <h2
                    className={`text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-200" : ""
                    }`}
                  >
                    Let's <span className="text-primary">Connect</span>
                  </h2>

                  <p
                    className={`text-muted-foreground mb-8 sm:mb-10 max-w-xl mx-auto animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-300" : ""
                    }`}
                  >
                    Need help with data analysis or visualization? I'm always
                    open to new opportunities and collaborations. Let's discuss
                    how I can help transform your data into valuable insights.
                  </p>

                  <div
                    className={`flex flex-col sm:flex-row items-center justify-center gap-4 animate-on-load ${
                      isLoaded ? "animate-fade-in-up animate-delay-400" : ""
                    }`}
                  >
                    <Button
                      size="lg"
                      onClick={() => (window.location.href = "/contact")}
                      className="bg-secondary hover:bg-secondary/90 text-secondary-foreground border-0 group text-base px-8 py-3 rounded-lg shadow-[0_4px_12px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_16px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_6px_16px_rgba(0,0,0,0.3)] hover:scale-100 transition-all duration-300 w-full sm:w-auto"
                    >
                      Contact Me
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>

                    <Link
                      href="mailto: sarveshjathar448@gmail.com"
                      className="text-foreground/80 hover:text-foreground hover:border-foreground/20 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
                    >
                      <Mail className="h-4 w-4" />
                      sarveshjathar448@gmail.com
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer
            className={`py-8 sm:py-12 bg-background dark:bg-background/80 border-t border-border/30 px-4 sm:px-6 lg:px-8 animate-on-load ${
              isLoaded ? "animate-fade-in animate-delay-1400" : ""
            }`}
          >
            <div className="container mx-auto">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
                <div className="text-muted-foreground text-sm sm:text-base text-center md:text-left">
                  <p>
                    &copy; {new Date().getFullYear()} Sarvesh Jathar. All rights
                    reserved.
                  </p>
                </div>

                <div className="flex items-center gap-6">
                  <Link
                    href="/"
                    className="text-muted-foreground hover:text-foreground hover:text-primary transition-colors text-sm"
                  >
                    Home
                  </Link>
                  <div className="h-4 w-[1px] bg-border"></div>
                  <Link
                    href="/projects"
                    className="text-muted-foreground hover:text-foreground hover:text-primary transition-colors text-sm"
                  >
                    Projects
                  </Link>
                  <div className="h-4 w-[1px] bg-border"></div>
                  <Link
                    href="/contact"
                    className="text-muted-foreground hover:text-foreground hover:text-primary transition-colors text-sm"
                  >
                    Contact
                  </Link>
                </div>

                <div className="flex space-x-3">
                  {[
                    {
                      name: "LinkedIn",
                      logoDark: "/logos_darkMode/linkedin_darkMode.png",
                      logoLight: "/logos_darkMode/linkedin_darkMode.png",
                      href: "https://www.linkedin.com/in/sarvesh-jathar-04947b314/",
                    },
                    {
                      name: "GitHub",
                      logoDark: "/logos_darkMode/github_darkMode.png",
                      logoLight: "/logos_lightMode/github_lightMode.png",
                      href: "https://github.com/sarvesh-114",
                    },
                    // {
                    //   name: "Twitter",
                    //   logoDark: "/placeholder-logo.svg",
                    //   logoLight: "/placeholder-logo.svg",
                    //   href: "https://twitter.com/sarveshjathar",
                    // },
                  ].map((social, index) => (
                    <Link
                      key={index}
                      href={social.href}
                      className={`p-2 rounded-full bg-secondary/20 dark:bg-secondary/30 hover:bg-secondary/30 dark:hover:bg-secondary/40 shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center animate-on-load ${
                        isLoaded ? "animate-fade-in-up" : ""
                      }`}
                      style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                      aria-label={social.name}
                    >
                      <div className="bg-white dark:bg-gray-800 rounded-full p-1">
                        <Image
                          src={social.logoDark}
                          alt={social.name}
                          width={16}
                          height={16}
                          className="object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "/placeholder-logo.svg";
                          }}
                        />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
