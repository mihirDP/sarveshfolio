//  /components/ProjectCarousal.tsx
"use client";

import { PanInfo, animate, motion, useMotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fetchProjects } from "@/lib/projects";
import { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

interface ProjectCarousalProps {
  title?: string;
  subtitle?: string;
  autoScroll?: boolean;
  autoScrollInterval?: number;
  maxProjects?: number;
}

const ProjectCarousal = ({
  title,
  subtitle,
  autoScroll = true,
  autoScrollInterval = 5000,
  maxProjects = 6,
}: ProjectCarousalProps) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselWidth, setCarouselWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const animationRef = useRef<any>(null);
  // Add this state to track if it's a drag or click
  const [dragStartPosition, setDragStartPosition] = useState({ x: 0, y: 0 });

  // Load projects on component mount
  useEffect(() => {
    const loadProjects = async () => {
      try {
        const projectsData = await fetchProjects();
        setProjects(projectsData);
      } catch (error) {
        console.error("Failed to load projects:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProjects();
  }, []);

  // Motion value for horizontal scrolling
  const x = useMotionValue(0);

  // Card width including gap (responsive)
  const [cardWidth, setCardWidth] = useState(280); // Base card width
  const [gap, setGap] = useState(40); // Default gap size
  const itemWidth = cardWidth + gap;

  // Update card width and gap based on screen size
  useEffect(() => {
    const updateResponsiveValues = () => {
      if (window.innerWidth < 640) {
        // Mobile - reduced card width and increased gap for better mobile display
        setCardWidth(200);
        setGap(40); // Increased gap for mobile
      } else if (window.innerWidth < 1024) {
        // Tablet
        setCardWidth(250);
        setGap(50); // Increased gap for tablet
      } else {
        // Desktop
        setCardWidth(280);
        setGap(70); // Increased gap for desktop
      }
    };

    // Set initial values
    updateResponsiveValues();

    // Add resize listener
    window.addEventListener("resize", updateResponsiveValues);

    // Cleanup
    return () => window.removeEventListener("resize", updateResponsiveValues);
  }, []);

  // Create infinite loop by tripling the projects
  const infiniteProjects = [...projects, ...projects, ...projects];
  const totalWidth = infiniteProjects.length * itemWidth;

  // Auto-scroll configuration
  const AUTO_SCROLL_SPEED = 0.3; // Slower speed for better viewing of the scaling effect
  const SCROLL_DIRECTION = -1; // -1 for left, 1 for right

  // Create motion values for each card (all set to 1 for linear scrolling)
  // We'll keep this structure to maintain compatibility with the rest of the code
  const cardScales = Array.from({ length: 30 }, () => useMotionValue(1));

  // Auto-scroll animation loop
  useEffect(() => {
    const startAutoScroll = () => {
      const animate = () => {
        if (!isDragging && !isHovered) {
          const currentX = x.get();
          const newX = currentX + AUTO_SCROLL_SPEED * SCROLL_DIRECTION;

          // Infinite loop logic for auto-scroll
          const resetThreshold = itemWidth * projects.length;

          if (newX <= -resetThreshold * 2) {
            // Reset to middle section when reaching end
            x.set(newX + resetThreshold);
          } else if (newX >= 0) {
            // Reset to middle section when reaching beginning
            x.set(newX - resetThreshold);
          } else {
            x.set(newX);
          }
        }

        animationRef.current = requestAnimationFrame(animate);
      };

      animate();
    };

    startAutoScroll();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isDragging, isHovered, x, itemWidth, SCROLL_DIRECTION, projects.length]);

  // Calculate carousel width on mount and resize
  useEffect(() => {
    const updateCarouselWidth = () => {
      if (carouselRef.current) {
        setCarouselWidth(carouselRef.current.offsetWidth);
      }
    };

    updateCarouselWidth();
    window.addEventListener("resize", updateCarouselWidth);

    return () => window.removeEventListener("resize", updateCarouselWidth);
  }, []);

  // Handle drag start
  const handleDragStart = (event: MouseEvent | TouchEvent | PointerEvent) => {
    setIsDragging(true);
    const clientX =
      "touches" in event ? event.touches[0].clientX : event.clientX;
    const clientY =
      "touches" in event ? event.touches[0].clientY : event.clientY;
    setDragStartPosition({ x: clientX, y: clientY });
  };

  // Handle drag end
  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setIsDragging(false);

    // Check if this was actually a drag or just a click
    const clientX =
      "changedTouches" in event
        ? event.changedTouches[0].clientX
        : event.clientX;
    const clientY =
      "changedTouches" in event
        ? event.changedTouches[0].clientY
        : event.clientY;

    const dragDistance = Math.sqrt(
      Math.pow(clientX - dragStartPosition.x, 2) +
        Math.pow(clientY - dragStartPosition.y, 2)
    );

    // If drag distance is small, it was likely a click - don't prevent it
    if (dragDistance < 10) {
      return;
    }

    const currentX = x.get();
    const velocity = info.velocity.x;

    // Calculate final position with momentum
    let finalX = currentX + velocity * 0.1;

    // Infinite loop logic - reset position when reaching boundaries
    const resetThreshold = itemWidth * projects.length;

    if (finalX > 0) {
      finalX = finalX - resetThreshold;
    } else if (finalX < -resetThreshold * 2) {
      finalX = finalX + resetThreshold;
    }

    // Smooth animation to final position
    animate(x, finalX, {
      type: "spring",
      stiffness: 300,
      damping: 30,
    });
  };

  // Handle mouse enter - pause auto-scroll
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // Handle mouse leave - resume auto-scroll
  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  // Snap to nearest card on drag end
  const snapToCard = () => {
    const currentX = x.get();
    const cardIndex = Math.round(-currentX / itemWidth);
    const targetX = -cardIndex * itemWidth;

    x.set(targetX);
  };

  // No scaling calculation needed for linear scrolling

  // No need to update scales for linear scrolling
  useEffect(() => {
    if (cardScales.length === 0) return;

    // Set all scales to 1 for linear scrolling
    infiniteProjects.forEach((_, index) => {
      // Only update scales for indices that exist in our cardScales array
      if (index < cardScales.length) {
        cardScales[index].set(1);
      }
    });
  }, [infiniteProjects, cardScales]);

  // Show loading state
  if (loading) {
    return (
      <div className="relative w-full py-8 my-0 overflow-hidden flex items-center justify-center">
        <div className="text-white text-xl">Loading projects...</div>
      </div>
    );
  }

  // Calculate active index outside of the render function
  const getActiveIndex = () => {
    const currentPosition = -x.get() % (itemWidth * projects.length);
    const currentIndex =
      Math.round(currentPosition / itemWidth) % projects.length;
    return currentIndex >= 0 ? currentIndex : projects.length + currentIndex;
  };

  const activeIndex = getActiveIndex();

  return (
    <div className="relative w-full py-8 my-8 overflow-hidden">
      {/* Main carousel container */}
      <div
        ref={carouselRef}
        className="relative mx-auto max-w-[95%] px-4 flex items-center justify-center"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{ perspective: "1000px" }} // Add perspective for better 3D effect
      >
        {/* Carousel track */}
        <motion.div
          className="w-full relative flex items-center"
          style={{ x }}
          drag="x"
          dragConstraints={{
            left: -totalWidth + carouselWidth,
            right: 0,
          }}
          dragElastic={0.1}
          dragMomentum={true}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          whileDrag={{ cursor: "grabbing" }}
        >
          {infiniteProjects.map((project, index) => (
            <motion.div
              key={`${project.title}-${index}`}
              className="inline-flex px-3 sm:px-4 md:px-5 cursor-grab active:cursor-grabbing"
              style={{
                width: cardWidth,
                marginRight: gap,
                // No scaling for linear scrolling
                zIndex: index, // Simple z-index based on order
                willChange: "transform", // Optimize for performance
              }}
              // Remove whileHover to prevent scaling issues when mouse leaves
              // The card already has a highlight effect from ProjectCard component
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            >
              <div className="w-full transition-all duration-300 ease-out">
                <ProjectCard {...project} index={index} />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Navigation indicators - modern style */}
      <div className="flex justify-center mt-12 gap-4">
        {projects.map((_, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.button
              key={index}
              className={`relative h-2 rounded-full transition-all duration-300 overflow-hidden ${
                isActive
                  ? "w-10 bg-primary"
                  : "w-2 bg-muted hover:bg-primary/50"
              }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const targetX = -index * itemWidth;
                animate(x, targetX, {
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                });
              }}
            >
              {isActive && (
                <motion.div
                  className="absolute inset-0 bg-primary/50"
                  animate={{ x: ["100%", "-100%"] }}
                  transition={{
                    repeat: Infinity,
                    duration: 1.5,
                    ease: "linear",
                  }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Auto-scroll status indicator - modern glass style */}
      <motion.div
        className="absolute top-4 right-6 flex items-center gap-2 text-muted-foreground text-xs backdrop-blur-md bg-background/30 border border-border/20 px-3 py-1.5 rounded-full shadow-sm"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.3 }}
      >
        <motion.div
          className={`w-2 h-2 rounded-full ${
            !isDragging && !isHovered ? "bg-green-400" : "bg-amber-400"
          }`}
          animate={
            !isDragging && !isHovered
              ? {
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5],
                }
              : {}
          }
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <span>
          {isDragging ? "Dragging" : isHovered ? "Paused" : "Auto-scrolling"}
        </span>
      </motion.div>

      {/* Interaction instructions - modern style */}
      <motion.div
        className="text-center mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDragging ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <span className="backdrop-blur-md bg-background/30 border border-border/20 px-4 py-1.5 rounded-full text-sm text-muted-foreground inline-flex items-center gap-2 shadow-sm">
          <svg
            width="15"
            height="15"
            viewBox="0 0 15 15"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-70"
          >
            <path
              d="M7.5 0C7.77614 0 8 0.223858 8 0.5V14.5C8 14.7761 7.77614 15 7.5 15C7.22386 15 7 14.7761 7 14.5V0.5C7 0.223858 7.22386 0 7.5 0Z"
              fill="currentColor"
            />
            <path
              d="M2.35355 5.64645C2.54882 5.45118 2.54882 5.13176 2.35355 4.9365L2.14645 4.72939C1.95118 4.53412 1.63176 4.53412 1.4365 4.72939C1.24124 4.92465 1.24124 5.24408 1.4365 5.43934L1.64361 5.64645C1.83887 5.84171 2.15829 5.84171 2.35355 5.64645Z"
              fill="currentColor"
            />
            <path
              d="M2.35355 4.9365C2.15829 4.74123 1.83887 4.74123 1.64361 4.9365L0.646447 5.93366C0.451184 6.12892 0.451184 6.44834 0.646447 6.64361C0.841709 6.83887 1.16113 6.83887 1.35639 6.64361L2.35355 5.64645C2.54882 5.45118 2.54882 5.13176 2.35355 4.9365Z"
              fill="currentColor"
            />
            <path
              d="M13.5 7C13.7761 7 14 7.22386 14 7.5C14 7.77614 13.7761 8 13.5 8H1.5C1.22386 8 1 7.77614 1 7.5C1 7.22386 1.22386 7 1.5 7H13.5Z"
              fill="currentColor"
            />
            <path
              d="M12.6464 4.9365C12.4512 4.74123 12.1317 4.74123 11.9365 4.9365C11.7412 5.13176 11.7412 5.45118 11.9365 5.64645L12.9336 6.64361C13.1289 6.83887 13.4483 6.83887 13.6436 6.64361C13.8388 6.44834 13.8388 6.12892 13.6436 5.93366L12.6464 4.9365Z"
              fill="currentColor"
            />
            <path
              d="M11.9365 5.64645C12.1317 5.84171 12.4512 5.84171 12.6464 5.64645L13.6436 4.64929C13.8388 4.45403 13.8388 4.1346 13.6436 3.93934C13.4483 3.74408 13.1289 3.74408 12.9336 3.93934L11.9365 4.9365C11.7412 5.13176 11.7412 5.45118 11.9365 5.64645Z"
              fill="currentColor"
            />
          </svg>
          {isHovered ? "Hover to rotate • " : ""}Drag to explore projects
          {!isHovered ? " • Auto-scrolling active" : ""}
        </span>
      </motion.div>
    </div>
  );
};

export default ProjectCarousal;
