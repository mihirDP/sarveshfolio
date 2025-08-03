"use client";

import { useState, useEffect, MouseEvent } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { fetchProjects, fetchCategories } from "@/lib/projects";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import Image from "next/image";
import { useTheme } from "next-themes";

// TypeScript interfaces for the media structure
interface MediaItem {
  type: "image" | "video";
  url: string;
}

interface Project {
  title: string;
  slug: string;
  category: string | string[];
  description: string;
  media: MediaItem[];
  software: string[];
}

// Categories will be loaded dynamically

// Get the appropriate logo path based on theme and available versions
const getLogoPath = (software: string, theme: string | undefined): string => {
  // Default fallback
  if (!software) return "/placeholder-logo.svg";

  const softwareKey = software.replace(/\s+/g, "").toLowerCase();

  // Map software names to their respective logo paths
  switch (softwareKey) {
    // Logos with all three versions (colored, dark, light)
    case "unrealengine":
      return theme === "dark"
        ? "/logos_darkMode/UE_darkMode.png"
        : theme === "light"
        ? "/logos_lightMode/UE_lightMode.png"
        : "/logos_darkMode/UE_darkMode.png"; // Fallback to dark mode version

    case "zbrush":
      return theme === "dark"
        ? "/logos_darkMode/zbrush_darkMode.png"
        : theme === "light"
        ? "/logos_lightMode/Zbrush_lightMode.png"
        : "/logos_darkMode/zbrush_darkMode.png"; // Fallback to dark mode version

    case "instagram":
      return theme === "dark"
        ? "/logos_darkMode/instagram_darkMode.png"
        : theme === "light"
        ? "/logos_lightMode/instagram_lightMode.png"
        : "/logos_darkMode/instagram_darkMode.png"; // Fallback to dark mode version

    // Logos with colored and dark versions
    case "blender":
      return theme === "dark"
        ? "/logos_darkMode/blender_darkMode.png"
        : "/logos_colored/blender_colored.png";

    case "substancepainter":
      return theme === "dark"
        ? "/logos_darkMode/Adobe_Substance_3D_Painter_icon_darkMode.svg"
        : "/logos_colored/subpainter_colored.png";

    case "behance":
      return theme === "dark"
        ? "/logos_darkMode/behance_darkMode.png"
        : "/logos_colored/behance_colored.png";

    case "artstation":
      return theme === "dark"
        ? "/logos_darkMode/artstation_darkMode.png"
        : "/logos_colored/artstation_colored.png";

    case "linkedin":
      return theme === "dark"
        ? "/logos_darkMode/linkedin_darkMode.png"
        : "/logos_colored/linkedin_colored.svg";

    // Logos with only colored versions
    case "3dsmax":
      return "/logos_colored/3Ds_colored.png";

    case "marvelousdesigner":
      return "/logos_colored/Marvelous-designer__colored.svg";

    case "maya":
      return "/logos_colored/maya__colored.png";

    // Logos with only dark versions
    case "substance3d":
      return theme === "dark"
        ? "/logos_darkMode/Adobe_Substance_3D_icon_darkMode.svg"
        : "/placeholder-logo.svg";

    // Default fallback
    default:
      console.log(`No logo found for: ${software}`);
      return "/placeholder-logo.svg";
  }
};

// Skeleton Loader Components
const ProjectCardSkeleton = ({ className = "" }: { className?: string }) => {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl backdrop-blur-xl bg-card/30 dark:bg-card/20 border border-border/40 shadow-xl h-64 animate-pulse ${className}`}
    >
      {/* Image skeleton */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 dark:from-primary/10 dark:to-secondary/10" />

      {/* Content skeleton */}
      <div className="relative z-10 p-4 h-full flex flex-col justify-between">
        <div>
          {/* Category badges skeleton */}
          <div className="flex flex-wrap gap-1 mb-2">
            <div className="h-5 w-16 bg-primary/10 dark:bg-primary/20 rounded-full" />
            <div className="h-5 w-12 bg-primary/10 dark:bg-primary/20 rounded-full" />
          </div>

          {/* Title skeleton */}
          <div className="h-6 bg-foreground/20 rounded mb-2 w-3/4" />

          {/* Description skeleton */}
          <div className="space-y-1">
            <div className="h-3 bg-muted-foreground/15 rounded w-full" />
            <div className="h-3 bg-muted-foreground/15 rounded w-2/3" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          {/* Software badges skeleton */}
          <div className="flex gap-1">
            <div className="w-6 h-6 bg-secondary/20 rounded-full" />
            <div className="w-6 h-6 bg-secondary/20 rounded-full" />
            <div className="w-6 h-6 bg-secondary/20 rounded-full" />
          </div>

          {/* Media count skeleton */}
          <div className="h-3 w-12 bg-muted-foreground/15 rounded" />
        </div>
      </div>
    </div>
  );
};

const FilterButtonSkeleton = () => {
  return (
    <div className="px-6 py-3 rounded-full bg-primary/10 dark:bg-primary/20 border border-primary/20 animate-pulse shadow-sm">
      <div className="h-4 w-16 bg-foreground/20 rounded" />
    </div>
  );
};

export default function ProjectsClient() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [fullscreenMedia, setFullscreenMedia] = useState<MediaItem | null>(
    null
  );
  const [fullscreenIndex, setFullscreenIndex] = useState(0);
  const [showAllMedia, setShowAllMedia] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [shareMenuOpen, setShareMenuOpen] = useState<number | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const searchParams = useSearchParams();
  const router = useRouter();
  const { resolvedTheme } = useTheme();

  // Load projects and categories on component mount
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [projectsData, categoriesData] = await Promise.all([
          fetchProjects(),
          fetchCategories(),
        ]);
        setProjects(projectsData);
        setCategories(categoriesData);
        setError(null);
      } catch (err) {
        setError("Failed to load projects");
        console.error("Error loading data:", err);
      } finally {
        setIsLoading(false);
        setIsLoaded(true);
      }
    };

    loadData();
  }, []);

  // Handle URL parameters for direct project access (legacy support)
  useEffect(() => {
    const projectSlug = searchParams.get("project");
    if (projectSlug && !isLoading) {
      const project = projects.find((p) => p.slug === projectSlug);
      if (project) {
        // Redirect to the dedicated project page
        router.push(`/projects/${projectSlug}`);
      }
    }
  }, [searchParams, isLoading, router]);

  // Add share utility functions
  const getProjectUrl = (project: Project) => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
    const slug =
      project.slug || project.title.toLowerCase().replace(/\s+/g, "-");
    return `${baseUrl}/projects/${project.slug}`;
  };

  const getShareContent = (project: Project) => {
    return {
      title: `Check out "${project.title}" - 3D Art Project`,
      description:
        project.description ||
        `Amazing 3D project by Mihir Patil featuring ${
          project.software?.join(", ") || "cutting-edge 3D technology"
        }.`,
      url: getProjectUrl(project),
    };
  };

  const handleShare = (
    platform: string,
    project: Project,
    e: MouseEvent<HTMLButtonElement>
  ) => {
    e.preventDefault();
    e.stopPropagation();

    const content = getShareContent(project);
    const encodedTitle = encodeURIComponent(content.title);
    const encodedDescription = encodeURIComponent(content.description);
    const encodedUrl = encodeURIComponent(content.url);

    let shareUrl = "";

    switch (platform) {
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodedTitle}%0A${encodedDescription}%0A${encodedUrl}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}&title=${encodedTitle}&summary=${encodedDescription}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`;
        break;
      case "telegram":
        shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`;
        break;
      case "copy":
        navigator.clipboard.writeText(content.url).then(() => {
          alert("Link copied to clipboard!");
        });
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }
  };

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) =>
          Array.isArray(project.category)
            ? project.category.includes(selectedCategory)
            : project.category === selectedCategory
        );

  const allCategories = categories;

  // Image carousel component for Bento cards
  const ImageCarousel = ({ images }: { images: MediaItem[] }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
      if (images.length <= 1) return;

      const interval = setInterval(() => {
        setIsVisible(false);
        setTimeout(() => {
          setCurrentIndex((prev) => (prev + 1) % images.length);
          setIsVisible(true);
        }, 300);
      }, 3000);

      return () => clearInterval(interval);
    }, [images.length]);

    if (images.length === 0) {
      return (
        <div className="absolute inset-0 bg-white/5 flex items-center justify-center">
          <div className="text-white/40 text-sm">No preview available</div>
        </div>
      );
    }

    return (
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={images[currentIndex].url}
          alt="Project preview"
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "/placeholder.svg";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
    );
  };

  // Software badges component
  const SoftwareBadges = ({ software }: { software: string[] }) => {
    return (
      <div className="flex flex-wrap gap-1 mt-2">
        {software.slice(0, 3).map((soft, index) => (
          <div
            key={index}
            className="flex items-center justify-center p-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
          >
            <img
              src={getLogoPath(soft, resolvedTheme)}
              alt={soft}
              className="w-4 h-4 object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = "/placeholder-logo.svg";
              }}
            />
          </div>
        ))}
        {software.length > 3 && (
          <div className="flex items-center justify-center px-2 py-1 text-xs rounded-full bg-white/10 text-white/60 backdrop-blur-sm border border-white/20">
            +{software.length - 3}
          </div>
        )}
      </div>
    );
  };

  // Function to render media thumbnail
  const renderMediaThumbnail = (mediaItem: MediaItem, index: number) => {
    const handleMediaClick = () => {
      setFullscreenMedia(mediaItem);
      setFullscreenIndex(index);
    };

    if (mediaItem.type === "image") {
      return (
        <div
          key={index}
          className="aspect-video bg-white/10 rounded-xl overflow-hidden cursor-pointer group hover:bg-white/20 transition-all duration-700"
          onClick={handleMediaClick}
        >
          <img
            src={mediaItem.url}
            alt={`Media ${index + 1}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = "/placeholder.svg";
            }}
          />
        </div>
      );
    } else {
      return (
        <div
          key={index}
          className="aspect-video bg-white/10 rounded-xl overflow-hidden cursor-pointer group hover:bg-white/20 transition-all duration-300 relative"
          onClick={handleMediaClick}
        >
          <video
            src={mediaItem.url}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            muted
            preload="metadata"
            onError={(e) => {
              const target = e.target as HTMLVideoElement;
              target.style.display = "none";
            }}
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
              <svg
                className="w-6 h-6 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
        </div>
      );
    }
  };

  // Navigate fullscreen media
  const navigateFullscreen = (direction: "next" | "prev") => {
    if (!selectedProject) return;

    const currentIndex = selectedProject.media.findIndex(
      (item) => item === fullscreenMedia
    );
    let newIndex;

    if (direction === "next") {
      newIndex = (currentIndex + 1) % selectedProject.media.length;
    } else {
      newIndex =
        currentIndex === 0
          ? selectedProject.media.length - 1
          : currentIndex - 1;
    }

    setFullscreenMedia(selectedProject.media[newIndex]);
    setFullscreenIndex(newIndex);
  };

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (fullscreenMedia) {
        if (e.key === "ArrowRight") navigateFullscreen("next");
        if (e.key === "ArrowLeft") navigateFullscreen("prev");
        if (e.key === "Escape") setFullscreenMedia(null);
      }
      if (selectedProject && e.key === "Escape" && !fullscreenMedia) {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [fullscreenMedia, selectedProject, navigateFullscreen]);

  // Function to render fullscreen media
  const renderFullscreenMedia = () => {
    if (!fullscreenMedia || !selectedProject) return null;

    return (
      <div
        className="fixed inset-0 bg-black/90 backdrop-blur-lg z-[60] flex items-center justify-center p-4"
        onClick={() => setFullscreenMedia(null)}
      >
        <div className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center">
          {/* Close button */}
          <Button
            onClick={() => setFullscreenMedia(null)}
            variant="ghost"
            className="absolute top-4 right-4 z-10 text-white/80 hover:text-white text-3xl font-bold w-12 h-12 flex items-center justify-center bg-black/50 rounded-full hover:bg-black/70 transition-all duration-300 p-0"
          >
            <X size={24} />
          </Button>

          {/* Navigation arrows */}
          {selectedProject.media.length > 1 && (
            <>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateFullscreen("prev");
                }}
                variant="ghost"
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 text-white/80 hover:text-white w-12 h-12 flex items-center justify-center bg-black/50 rounded-full hover:bg-black/70 transition-all duration-300 p-0"
              >
                <ChevronLeft size={24} />
              </Button>
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  navigateFullscreen("next");
                }}
                variant="ghost"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 text-white/80 hover:text-white w-12 h-12 flex items-center justify-center bg-black/50 rounded-full hover:bg-black/70 transition-all duration-300 p-0"
              >
                <ChevronRight size={24} />
              </Button>
            </>
          )}

          {/* Media counter */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-10 px-4 py-2 bg-black/50 rounded-full text-white/80 text-sm">
            {fullscreenIndex + 1} / {selectedProject.media.length}
          </div>

          {/* Media content */}
          <div
            className="w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {fullscreenMedia.type === "image" ? (
              <img
                src={fullscreenMedia.url}
                alt="Fullscreen view"
                className="max-w-full max-h-full object-contain rounded-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "/placeholder.svg";
                }}
              />
            ) : (
              <video
                src={fullscreenMedia.url}
                controls
                autoPlay
                className="max-w-full max-h-full object-contain rounded-lg"
                onError={(e) => {
                  console.log("Video failed to load:", fullscreenMedia.url);
                }}
              />
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className={`min-h-screen bg-background relative overflow-hidden ${
        isLoaded ? "loaded" : ""
      }`}
    >
      {/* Minimalist background - just a subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background to-background"></div>

      <div className="relative z-10 p-6 max-w-7xl mx-auto">
        {/* Back Button */}
        <Link href="/">
          <Button
            variant="ghost"
            className={`group flex items-center text-muted-foreground hover:text-foreground transition-all duration-300 hover:bg-primary/10 px-4 py-2 rounded-full fixed top-8 left-8 z-20 animate-on-load ${
              isLoaded ? "animate-fade-in animate-delay-200" : ""
            }`}
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform duration-300" />
            Back to Home
          </Button>
        </Link>
        <Navbar />

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-background/80 backdrop-blur-xl z-40 flex items-center justify-center p-4 overflow-y-auto">
            {/* Decorative elements for modal */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-primary/10 blur-3xl"></div>
            <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-secondary/10 blur-3xl"></div>
            <div className="max-w-6xl w-full max-h-[90vh] bg-card/80 dark:bg-card/40 rounded-3xl backdrop-blur-2xl border border-border/40 shadow-xl overflow-hidden">
              {/* Modal Header */}
              <div className="flex items-center justify-between p-6 border-b border-border/40">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">
                    {selectedProject.title}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {(Array.isArray(selectedProject.category)
                      ? selectedProject.category
                      : [selectedProject.category]
                    ).map((cat, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="bg-primary/10 hover:bg-primary/20 text-foreground border-primary/20 transition-colors"
                      >
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </div>
                <Button
                  onClick={() => setSelectedProject(null)}
                  variant="ghost"
                  className="text-muted-foreground hover:text-foreground text-2xl w-10 h-10 flex items-center justify-center bg-primary/10 rounded-full hover:bg-primary/20 transition-all duration-300 p-0"
                >
                  <X size={20} />
                </Button>
              </div>

              {/* Modal Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Media Grid */}
                  <div className="lg:col-span-2">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedProject.media.map((mediaItem, index) =>
                        renderMediaThumbnail(mediaItem, index)
                      )}
                    </div>
                  </div>

                  {/* Project Details */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center">
                        <Sparkles className="w-5 h-5 mr-2 text-primary" />
                        Description
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-3 flex items-center">
                        <Sparkles className="w-5 h-5 mr-2 text-primary" />
                        Software Used
                      </h3>
                      <div className="flex flex-wrap gap-3">
                        {selectedProject.software.map((soft, i) => (
                          <div
                            key={i}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-card/50 text-foreground backdrop-blur-sm border border-border/40 hover:bg-primary/10 transition-colors"
                          >
                            <img
                              src={getLogoPath(soft, resolvedTheme)}
                              alt={soft}
                              className="w-5 h-5 object-contain"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.src = "/placeholder-logo.svg";
                              }}
                            />
                            <span className="text-sm font-medium">{soft}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        Media Count
                      </h3>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 text-white backdrop-blur-sm border border-white/20">
                          <span className="text-sm">
                            {
                              selectedProject.media.filter(
                                (m) => m.type === "image"
                              ).length
                            }{" "}
                            Images
                          </span>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 text-white backdrop-blur-sm border border-white/20">
                          <span className="text-sm">
                            {
                              selectedProject.media.filter(
                                (m) => m.type === "video"
                              ).length
                            }{" "}
                            Videos
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Fullscreen Media Modal */}
        {renderFullscreenMedia()}

        {/* Header - Minimalist */}
        <div
          className={`text-center mb-16 pt-20 animate-on-load ${
            isLoaded ? "animate-fade-in animate-delay-300" : ""
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Project Gallery
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto font-light">
            Explore my collection of 3D environments, character animations, and
            digital art creations
          </p>
        </div>

        {/* Filter Controls - Minimalist */}
        <div
          className={`flex flex-wrap gap-2 justify-center mb-12 max-w-3xl mx-auto animate-on-load ${
            isLoaded ? "animate-fade-in animate-delay-400" : ""
          }`}
        >
          {isLoading ? (
            // Show skeleton loaders for filter buttons
            <>
              <FilterButtonSkeleton />
              <FilterButtonSkeleton />
              <FilterButtonSkeleton />
              <FilterButtonSkeleton />
            </>
          ) : (
            // Show actual filter buttons
            <>
              <Button
                onClick={() => setSelectedCategory("All")}
                variant="ghost"
                className={`px-4 py-2 transition-all duration-200 ${
                  selectedCategory === "All"
                    ? "text-foreground font-medium border-b-2 border-primary rounded-none hover:bg-primary/10 hover:rounded-sm hover:border-none"
                    : "text-muted-foreground hover:text-foreground rounded-none hover:bg-primary/10 hover:rounded-sm hover:border-none"
                }`}
              >
                All Projects
              </Button>
              {allCategories.map((category) => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant="ghost"
                  className={`px-4 py-2 transition-all duration-200 ${
                    selectedCategory === category
                      ? "text-foreground font-medium border-b-2 border-primary rounded-none hover:bg-primary/10 hover:rounded-sm hover:border-none"
                      : "text-muted-foreground hover:text-foreground rounded-none hover:bg-primary/10 hover:rounded-sm hover:border-none"
                  }`}
                >
                  {category}
                </Button>
              ))}
            </>
          )}
        </div>

        {/* Project Cards - Minimalist Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto animate-on-load ${
            isLoaded ? "animate-fade-in animate-delay-500" : ""
          }`}
        >
          {isLoading
            ? // Show skeleton loaders for project cards
              Array.from({ length: 6 }).map((_, index) => (
                <ProjectCardSkeleton key={index} className="h-[400px]" />
              ))
            : // Show actual project cards with animations
              filteredProjects.map((project, index) => {
                const imageMedia = project.media.filter(
                  (item) => item.type === "image"
                );

                return (
                  <div
                    key={index}
                    className={`group relative overflow-hidden rounded-lg bg-card/50 border border-border/20 shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer h-[400px] animate-on-load ${
                      isLoaded ? "animate-fade-in" : ""
                    }`}
                    style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                    onClick={() => router.push(`/projects/${project.slug}`)}
                  >
                    {/* Image Carousel Background */}
                    <ImageCarousel images={imageMedia} />

                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 bg-opacity-10" />

                    {/* Share Button */}
                    <div className="absolute top-4 right-4 z-50">
                      <div className="relative">
                        <Button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            setShareMenuOpen(
                              shareMenuOpen === index ? null : index
                            );
                          }}
                          variant="ghost"
                          className="p-2 bg-background/60 backdrop-blur-sm rounded-full text-foreground hover:bg-primary/20 transition-colors opacity-0 group-hover:opacity-100 border border-border/40"
                          title="Share Project"
                        >
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                            />
                          </svg>
                        </Button>

                        {/* Share Menu */}
                        {shareMenuOpen === index && (
                          <div className="absolute top-12 right-0 bg-card/80 backdrop-blur-md rounded-lg p-2 min-w-[200px] border border-border/40 shadow-lg z-50">
                            <div className="text-foreground text-xs font-medium mb-2 px-2 flex items-center">
                              <Sparkles className="w-3 h-3 mr-1 text-primary" />
                              Share Project
                            </div>
                            <div className="space-y-1">
                              <Button
                                onClick={(e) =>
                                  handleShare("whatsapp", project, e)
                                }
                                variant="ghost"
                                className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-md transition-colors text-sm justify-start"
                              >
                                <svg
                                  className="w-4 h-4 text-green-400"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785" />
                                </svg>
                                WhatsApp
                              </Button>
                              <Button
                                onClick={(e) =>
                                  handleShare("linkedin", project, e)
                                }
                                variant="ghost"
                                className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-md transition-colors text-sm justify-start"
                              >
                                <svg
                                  className="w-4 h-4 text-blue-400"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                                </svg>
                                LinkedIn
                              </Button>
                              <Button
                                onClick={(e) =>
                                  handleShare("twitter", project, e)
                                }
                                variant="ghost"
                                className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-md transition-colors text-sm justify-start"
                              >
                                <svg
                                  className="w-4 h-4 text-blue-300"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                                </svg>
                                Twitter
                              </Button>
                              <Button
                                onClick={(e) =>
                                  handleShare("facebook", project, e)
                                }
                                variant="ghost"
                                className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-md transition-colors text-sm justify-start"
                              >
                                <svg
                                  className="w-4 h-4 text-blue-500"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                                </svg>
                                Facebook
                              </Button>
                              <Button
                                onClick={(e) =>
                                  handleShare("telegram", project, e)
                                }
                                variant="ghost"
                                className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-md transition-colors text-sm justify-start"
                              >
                                <svg
                                  className="w-4 h-4 text-blue-400"
                                  fill="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                                </svg>
                                Telegram
                              </Button>
                              <Button
                                onClick={(e) => handleShare("copy", project, e)}
                                variant="ghost"
                                className="w-full flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-primary/10 rounded-md transition-colors text-sm justify-start"
                              >
                                <svg
                                  className="w-4 h-4 text-muted-foreground"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                                  />
                                </svg>
                                Copy Link
                              </Button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="relative z-10 p-4 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap gap-1 mb-2">
                          {(Array.isArray(project.category)
                            ? project.category.slice(0, 2)
                            : [project.category]
                          ).map((cat, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className="bg-primary/10 hover:bg-primary/20 text-foreground border-primary/20 transition-colors"
                            >
                              {cat}
                            </Badge>
                          ))}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 px-4 py-12 bg-gradient-to-t from-black/60 to-transparent">
                          <Badge className="backdrop-blur-sm bg-neutral-900/10 dark:bg-neutral-900/50 border-none px-4 hover:shadow-none hover:scale-100">
                            <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                              {project.title}
                            </h3>
                          </Badge>
                          <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                            {project.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <SoftwareBadges software={project.software} />
                        <div className="text-xs text-muted-foreground flex items-center">
                          <Sparkles className="w-3 h-3 mr-1 text-primary" />
                          {project.media.length} media
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>
    </div>
  );
}
