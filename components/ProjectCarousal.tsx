//  /components/ProjectCarousal.tsx
"use client";

import {
  PanInfo,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fetchProjects } from "@/lib/projects";
import { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const ProjectCarousel = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselWidth, setCarouselWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const animationRef = useRef<any>(null);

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

  // Motion values for smooth dragging
  const x = useMotionValue(0);
  const rotateY = useTransform(x, [-200, 0, 200], [-5, 0, 5]);

  // Card width including gap (responsive) - modified for portrait layout
  const [cardWidth, setCardWidth] = useState(280); // Base card width - reduced for portrait layout
  const gap = 24; // Gap between cards
  const itemWidth = cardWidth + gap;

  // Update card width based on screen size - modified for portrait layout
  useEffect(() => {
    const updateCardWidth = () => {
      if (window.innerWidth < 640) {
        // Mobile
        setCardWidth(220);
      } else if (window.innerWidth < 1024) {
        // Tablet
        setCardWidth(250);
      } else {
        // Desktop
        setCardWidth(280);
      }
    };

    // Set initial width
    updateCardWidth();

    // Add resize listener
    window.addEventListener("resize", updateCardWidth);

    // Cleanup
    return () => window.removeEventListener("resize", updateCardWidth);
  }, []);

  // Auto-scroll configuration
  const AUTO_SCROLL_SPEED = 0.5; // Pixels per frame (adjust for speed)
  const SCROLL_DIRECTION = -1; // -1 for left, 1 for right

  // Create infinite loop by tripling the projects
  const infiniteProjects = [...projects, ...projects, ...projects];
  const totalWidth = infiniteProjects.length * itemWidth;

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

  // Handle drag start - pause auto-scroll
  // Add this state to track if it's a drag or click
  const [dragStartPosition, setDragStartPosition] = useState({ x: 0, y: 0 });

  // Modify handleDragStart
  const handleDragStart = (event: MouseEvent | TouchEvent | PointerEvent) => {
    setIsDragging(true);
    const clientX =
      "touches" in event ? event.touches[0].clientX : event.clientX;
    const clientY =
      "touches" in event ? event.touches[0].clientY : event.clientY;
    setDragStartPosition({ x: clientX, y: clientY });
  };

  // Modify handleDragEnd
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

  // Show loading state
  if (loading) {
    return (
      <div className="relative w-full py-8 my-0 overflow-hidden flex items-center justify-center">
        <div className="text-white text-xl">Loading projects...</div>
      </div>
    );
  }

  return (
    <div className="relative w-full py-12 my-4 overflow-hidden">
      {/* Background gradient for 3D depth */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent pointer-events-none" />

      {/* Section title with Eagle.cool style */}
      {/* <div className="mb-8 text-center">
        <h3 className="text-2xl font-medium mb-2 text-foreground">
          Featured Projects
        </h3>
        <p className="text-muted-foreground max-w-md mx-auto">
          Explore my recent work and creative endeavors
        </p>
      </div> */}

      {/* Main carousel container */}
      <motion.div
        ref={carouselRef}
        className="relative perspective-1000 mx-auto max-w-[95%] px-4"
        style={{ rotateY }}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <motion.div
          className="flex gap-6 cursor-grab active:cursor-grabbing py-4"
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
              className="flex-shrink-0 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <ProjectCard {...project} index={index} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Navigation indicators with Eagle.cool style */}
      <div className="flex justify-center mt-8 gap-3">
        {projects.map((_, index) => {
          const currentIndex = Math.abs(
            Math.round(x.get() / -itemWidth) % projects.length
          );
          const isActive = currentIndex === index;

          return (
            <motion.button
              key={index}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                isActive
                  ? "bg-primary shadow-[0_0_10px_rgba(var(--primary)/0.5)]"
                  : "bg-muted hover:bg-primary/50"
              }`}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => {
                const targetX = -index * itemWidth;
                animate(x, targetX, {
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                });
              }}
            />
          );
        })}
      </div>

      {/* Auto-scroll status indicator with Eagle.cool style */}
      <motion.div
        className="absolute top-4 right-6 flex items-center gap-2 text-muted-foreground text-xs glass px-3 py-1.5 rounded-full shadow-sm"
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

      {/* Drag instruction text with Eagle.cool style */}
      <motion.div
        className="text-center mt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: isDragging ? 0 : 1 }}
        transition={{ duration: 0.3 }}
      >
        <span className="glass px-4 py-1.5 rounded-full text-sm text-muted-foreground inline-flex items-center gap-2">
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
          {isHovered ? "Hover paused • " : ""}Drag to explore projects
          {!isHovered ? " • Auto-scrolling active" : ""}
        </span>
      </motion.div>
    </div>
  );
};

export default ProjectCarousel;
