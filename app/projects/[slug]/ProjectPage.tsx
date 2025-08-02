"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  X,
  ChevronLeft,
  ChevronRight,
  Share2,
  ArrowLeftCircle,
  ArrowRightCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { Project, MediaItem } from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { fetchProjects } from "@/lib/projects";

interface ProjectPageProps {
  project: Project;
}

const ProjectPage: React.FC<ProjectPageProps> = ({ project }) => {
  const router = useRouter();
  const { resolvedTheme } = useTheme();
  const [fullscreenMedia, setFullscreenMedia] = useState<MediaItem | null>(
    null
  );
  const [fullscreenIndex, setFullscreenIndex] = useState<number>(0);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [prevProject, setPrevProject] = useState<Project | null>(null);
  const [nextProject, setNextProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Fetch adjacent projects
  useEffect(() => {
    const loadAdjacentProjects = async () => {
      try {
        const allProjects = await fetchProjects();
        const currentIndex = allProjects.findIndex(
          (p) => p.slug === project.slug
        );

        if (currentIndex > 0) {
          setPrevProject(allProjects[currentIndex - 1]);
        } else {
          // Wrap around to the last project
          setPrevProject(allProjects[allProjects.length - 1]);
        }

        if (currentIndex < allProjects.length - 1) {
          setNextProject(allProjects[currentIndex + 1]);
        } else {
          // Wrap around to the first project
          setNextProject(allProjects[0]);
        }
      } catch (error) {
        console.error("Error loading adjacent projects:", error);
      }
    };

    loadAdjacentProjects();
  }, [project.slug]);

  // Navigate to adjacent project
  const navigateToProject = (projectSlug: string) => {
    if (isLoading) return;
    setIsLoading(true);

    // Add a small delay to show loading state
    setTimeout(() => {
      router.push(`/projects/${projectSlug}`);
    }, 100);
  };

  // Reset loading state when component unmounts or when project changes
  useEffect(() => {
    setIsLoading(false);

    return () => {
      setIsLoading(false);
    };
  }, [project.slug]);

  // Generate project URL for sharing
  const getProjectUrl = () => {
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
    return `${baseUrl}/projects/${project.slug}`;
  };

  // Generate share content
  const getShareContent = () => {
    const projectUrl = getProjectUrl();
    const shareText = `Check out this amazing project: "${
      project.title
    }" - ${project.description.slice(0, 100)}${
      project.description.length > 100 ? "..." : ""
    }`;
    return { projectUrl, shareText };
  };

  // Share handlers
  const handleShare = (platform: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const { projectUrl, shareText } = getShareContent();
    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(projectUrl);
    const encodedTitle = encodeURIComponent(project.title);

    let shareUrl = "";

    switch (platform) {
      case "whatsapp":
        shareUrl = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`;
        break;
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${encodedTitle}`;
        break;
      case "telegram":
        shareUrl = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
        break;
      case "copy":
        navigator.clipboard.writeText(projectUrl).then(() => {
          alert("Project link copied to clipboard!");
        });
        return;
      default:
        return;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "noopener,noreferrer");
    }

    setShowShareMenu(false);
  };

  // Handle thumbnail click to open fullscreen view
  const handleThumbnailClick = (media: MediaItem, index: number) => {
    setFullscreenMedia(media);
    setFullscreenIndex(index);
  };

  // Navigate through fullscreen media
  const navigateFullscreen = (direction: "prev" | "next") => {
    if (!project.media.length) return;

    let newIndex = fullscreenIndex;
    if (direction === "prev") {
      newIndex =
        (fullscreenIndex - 1 + project.media.length) % project.media.length;
    } else {
      newIndex = (fullscreenIndex + 1) % project.media.length;
    }

    setFullscreenIndex(newIndex);
    setFullscreenMedia(project.media[newIndex]);
  };

  // Keyboard navigation for fullscreen view and project navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Handle fullscreen media navigation
      if (fullscreenMedia) {
        if (e.key === "ArrowLeft") {
          navigateFullscreen("prev");
        } else if (e.key === "ArrowRight") {
          navigateFullscreen("next");
        } else if (e.key === "Escape") {
          setFullscreenMedia(null);
        }
      }
      // Handle project navigation with Alt+Arrow keys
      else if (!isLoading) {
        if (e.altKey && e.key === "ArrowLeft" && prevProject) {
          navigateToProject(prevProject.slug);
        } else if (e.altKey && e.key === "ArrowRight" && nextProject) {
          navigateToProject(nextProject.slug);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    fullscreenMedia,
    fullscreenIndex,
    project.media,
    prevProject,
    nextProject,
    isLoading,
  ]);

  // Get the appropriate logo path based on theme and available versions
  const getLogoPath = (software: string): string => {
    // Default fallback
    if (!software) return "/placeholder-logo.svg";

    const softwareKey = software.replace(/\s+/g, "").toLowerCase();

    // Map software names to their respective logo paths
    switch (softwareKey) {
      // Logos with all three versions (colored, dark, light)
      case "unrealengine":
        return resolvedTheme === "dark"
          ? "/logos_darkMode/UE_darkMode.png"
          : resolvedTheme === "light"
          ? "/logos_lightMode/UE_lightMode.png"
          : "/logos_darkMode/UE_darkMode.png"; // Fallback to dark mode version

      case "zbrush":
        return resolvedTheme === "dark"
          ? "/logos_darkMode/zbrush_darkMode.png"
          : resolvedTheme === "light"
          ? "/logos_lightMode/Zbrush_lightMode.png"
          : "/logos_darkMode/zbrush_darkMode.png"; // Fallback to dark mode version

      case "instagram":
        return resolvedTheme === "dark"
          ? "/logos_darkMode/instagram_darkMode.png"
          : resolvedTheme === "light"
          ? "/logos_lightMode/instagram_lightMode.png"
          : "/logos_darkMode/instagram_darkMode.png"; // Fallback to dark mode version

      // Logos with colored and dark versions
      case "blender":
        return resolvedTheme === "dark"
          ? "/logos_darkMode/blender_darkMode.png"
          : "/logos_colored/blender_colored.png";

      case "substancepainter":
        return resolvedTheme === "dark"
          ? "/logos_darkMode/Adobe_Substance_3D_Painter_icon_darkMode.svg"
          : "/logos_colored/subpainter_colored.png";

      case "behance":
        return resolvedTheme === "dark"
          ? "/logos_darkMode/behance_darkMode.png"
          : "/logos_colored/behance_colored.png";

      case "artstation":
        return resolvedTheme === "dark"
          ? "/logos_darkMode/artstation_darkMode.png"
          : "/logos_colored/artstation_colored.png";

      case "linkedin":
        return resolvedTheme === "dark"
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
        return resolvedTheme === "dark"
          ? "/logos_darkMode/Adobe_Substance_3D_icon_darkMode.svg"
          : "/placeholder-logo.svg";

      // Default fallback
      default:
        console.log(`No logo found for: ${software}`);
        return "/placeholder-logo.svg";
    }
  };

  // Render fullscreen media
  const renderFullscreenMedia = () => {
    if (!fullscreenMedia) return null;

    return (
      <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center">
        <button
          onClick={() => setFullscreenMedia(null)}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
          aria-label="Close fullscreen"
        >
          <X className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={() => navigateFullscreen("prev")}
          className="absolute left-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
          aria-label="Previous media"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        <button
          onClick={() => navigateFullscreen("next")}
          className="absolute right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors z-10"
          aria-label="Next media"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        <div className="relative w-full h-full flex items-center justify-center">
          {fullscreenMedia.type === "image" ? (
            <Image
              src={fullscreenMedia.url}
              alt={project.title}
              fill
              className="object-contain"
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
              className="max-w-full max-h-full"
              onError={(e) => {
                const target = e.target as HTMLVideoElement;
                target.src = "";
                target.poster = "/placeholder.svg";
              }}
            />
          )}
        </div>

        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-full bg-white/10 text-white text-sm">
          {fullscreenIndex + 1} / {project.media.length}
        </div>
      </div>
    );
  };

  // Count media types
  const mediaCount = {
    images: project.media.filter((item) => item.type === "image").length,
    videos: project.media.filter((item) => item.type === "video").length,
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Render fullscreen media if active */}
      {renderFullscreenMedia()}

      <div className="container mx-auto px-4 pt-24 pb-16">
        {/* Navigation */}
        <div className="mb-8 flex justify-between items-center">
          <Button
            variant="ghost"
            onClick={() => router.push("/projects")}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Projects
          </Button>

          <div className="flex items-center gap-2">
            {prevProject && (
              <Button
                variant="outline"
                onClick={() => navigateToProject(prevProject.slug)}
                disabled={isLoading}
                className="flex items-center gap-1 text-sm"
                title={`Previous: ${prevProject.title} (Alt+Left Arrow)`}
              >
                <ArrowLeftCircle className="w-4 h-4" />
                <span className="hidden sm:inline">Previous</span>
              </Button>
            )}

            {nextProject && (
              <Button
                variant="outline"
                onClick={() => navigateToProject(nextProject.slug)}
                disabled={isLoading}
                className="flex items-center gap-1 text-sm"
                title={`Next: ${nextProject.title} (Alt+Right Arrow)`}
              >
                <span className="hidden sm:inline">Next</span>
                <ArrowRightCircle className="w-4 h-4" />
              </Button>
            )}

            <div className="hidden md:block text-xs text-muted-foreground ml-2">
              <span className="italic">Use Alt+←/→ to navigate</span>
            </div>
          </div>
        </div>

        {/* Project header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{project.title}</h1>
            <div className="flex flex-wrap gap-2 mt-2">
              {Array.isArray(project.category) ? (
                project.category.map((cat, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-sm font-medium rounded-full bg-secondary/20 border border-secondary/30 text-foreground"
                  >
                    {cat}
                  </span>
                ))
              ) : (
                <span className="px-3 py-1 text-sm font-medium rounded-full bg-secondary/20 border border-secondary/30 text-foreground">
                  {project.category}
                </span>
              )}
            </div>
          </div>

          {/* Share button */}
          <div className="relative">
            <Button
              variant="outline"
              onClick={() => setShowShareMenu(!showShareMenu)}
              className="flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              Share
            </Button>

            {/* Share Menu */}
            {showShareMenu && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: -10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: -10 }}
                className="absolute top-12 right-0 bg-card/95 backdrop-blur-xl border border-primary/20 rounded-[var(--radius)] p-2 min-w-[200px] shadow-lg z-30"
              >
                <div className="text-foreground text-xs font-medium mb-2 px-2">
                  Share Project
                </div>
                <div className="space-y-1">
                  <button
                    onClick={(e) => handleShare("whatsapp", e)}
                    className="w-full flex items-center gap-3 px-3 py-2 text-foreground hover:bg-secondary/50 rounded-md transition-all duration-200 text-xs"
                  >
                    <svg
                      className="w-4 h-4 text-green-500 dark:text-green-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785" />
                    </svg>
                    WhatsApp
                  </button>
                  <button
                    onClick={(e) => handleShare("linkedin", e)}
                    className="w-full flex items-center gap-3 px-3 py-2 text-foreground hover:bg-secondary/50 rounded-md transition-all duration-200 text-xs"
                  >
                    <svg
                      className="w-4 h-4 text-blue-600 dark:text-blue-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    LinkedIn
                  </button>
                  <button
                    onClick={(e) => handleShare("twitter", e)}
                    className="w-full flex items-center gap-3 px-3 py-2 text-foreground hover:bg-secondary/50 rounded-md transition-all duration-200 text-xs"
                  >
                    <svg
                      className="w-4 h-4 text-blue-300"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                    Twitter
                  </button>
                  <button
                    onClick={(e) => handleShare("facebook", e)}
                    className="w-full flex items-center gap-3 px-3 py-2 text-foreground hover:bg-secondary/50 rounded-md transition-all duration-200 text-xs"
                  >
                    <svg
                      className="w-4 h-4 text-blue-500"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </button>
                  <button
                    onClick={(e) => handleShare("telegram", e)}
                    className="w-full flex items-center gap-3 px-3 py-2 text-foreground hover:bg-secondary/50 rounded-md transition-all duration-200 text-xs"
                  >
                    <svg
                      className="w-4 h-4 text-blue-400"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                    </svg>
                    Telegram
                  </button>
                  <button
                    onClick={(e) => handleShare("copy", e)}
                    className="w-full flex items-center gap-3 px-3 py-2 text-foreground hover:bg-secondary/50 rounded-md transition-all duration-200 text-xs"
                  >
                    <svg
                      className="w-4 h-4 text-gray-300"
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
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-[calc(100vh-200px)]">
          {/* Media gallery */}
          <div className="lg:col-span-2 flex flex-col">
            {project.media.length > 0 ? (
              <div className="flex flex-col gap-6 h-full overflow-y-auto">
                {project.media.map((media, index) => (
                  <div
                    key={index}
                    className="relative aspect-video bg-card/50 rounded-lg overflow-hidden cursor-pointer group w-full"
                    onClick={() => handleThumbnailClick(media, index)}
                  >
                    {media.type === "image" ? (
                      <Image
                        src={media.url}
                        alt={`${project.title} - ${index + 1}`}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/placeholder.svg";
                        }}
                      />
                    ) : (
                      <div className="relative w-full h-full">
                        <Image
                          src={
                            media.url.replace(".mp4", ".jpg") ||
                            "/placeholder.svg"
                          }
                          alt={`${project.title} - Video ${index + 1}`}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "/placeholder.svg";
                          }}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors">
                          <svg
                            className="w-12 h-12 text-white opacity-80 group-hover:opacity-100 transition-opacity"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">
                      {media.type === "image" ? "Image" : "Video"}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full bg-card/50 rounded-lg p-8 border border-primary/10">
                <p className="text-muted-foreground">
                  No media available for this project
                </p>
              </div>
            )}
          </div>

          {/* Project details */}
          <div className="space-y-6">
            {/* Description */}
            <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-primary/10">
              <h2 className="text-xl font-semibold mb-4">About This Project</h2>
              <p className="text-muted-foreground leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Software used */}
            {project.software && project.software.length > 0 && (
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-primary/10">
                <h2 className="text-xl font-semibold mb-4">Software Used</h2>
                <div className="flex flex-wrap gap-3">
                  {project.software.map((soft, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/20 border border-secondary/30 text-foreground"
                    >
                      <div className="bg-background rounded-full p-1">
                        <Image
                          src={getLogoPath(soft)}
                          alt={soft}
                          width={20}
                          height={20}
                          className="object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = "/placeholder-logo.svg";
                          }}
                        />
                      </div>
                      <span className="font-medium">{soft}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Media count - only show if there are media items */}
            {(mediaCount.images > 0 || mediaCount.videos > 0) && (
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-primary/10">
                <h2 className="text-xl font-semibold mb-4">Media</h2>
                <div className="flex gap-4">
                  {mediaCount.images > 0 && (
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-5 h-5 text-primary"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                      <span className="text-muted-foreground">
                        {mediaCount.images} Image
                        {mediaCount.images !== 1 ? "s" : ""}
                      </span>
                    </div>
                  )}
                  {mediaCount.videos > 0 && (
                    <div className="flex items-center gap-2">
                      <svg
                        className="w-5 h-5 text-primary"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                      <span className="text-muted-foreground">
                        {mediaCount.videos} Video
                        {mediaCount.videos !== 1 ? "s" : ""}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
