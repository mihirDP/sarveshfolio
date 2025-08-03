import React from "react";
import { MediaItem, Project, projects as localProjects } from "@/data/projects";

// Cache for projects data
let projectsCache: Project[] | null = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// No need for transformation function as we're using local data directly

// Fetch all projects with related data
export async function fetchProjects(): Promise<Project[]> {
  // Check cache first
  const now = Date.now();
  if (projectsCache && now - cacheTimestamp < CACHE_DURATION) {
    return projectsCache;
  }

  try {
    // Use local projects data instead of fetching from Supabase
    const projects = localProjects;

    // Update cache
    projectsCache = projects;
    cacheTimestamp = now;

    return projects;
  } catch (error) {
    console.error("Failed to fetch projects:", error);
    // Return empty array on error to prevent app crash
    return [];
  }
}

// Fetch a single project by slug
export async function fetchProjectBySlug(
  slug: string
): Promise<Project | null> {
  try {
    // Find project with matching slug in local data
    const project = localProjects.find((p) => p.slug === slug);

    if (!project) {
      return null;
    }

    return project;
  } catch (error) {
    console.error("Failed to fetch project by slug:", error);
    return null;
  }
}

// Get all unique categories
export async function fetchCategories(): Promise<string[]> {
  try {
    // Extract categories from local projects data
    const allCategories = localProjects.flatMap((project) => {
      if (Array.isArray(project.category)) {
        return project.category;
      } else if (project.category) {
        return [project.category];
      }
      return [];
    });

    // Get unique categories
    const uniqueCategories = [...new Set(allCategories)];
    return uniqueCategories;
  } catch (error) {
    console.error("Failed to fetch categories:", error);
    return [];
  }
}

// Clear cache (useful for development or when data is updated)
export function clearProjectsCache(): void {
  projectsCache = null;
  cacheTimestamp = 0;
}

// Hook for React components to use projects data
export function useProjects() {
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  const loadProjects = React.useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      // Get projects from local data
      const data = await fetchProjects();
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load projects");
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const refetch = React.useCallback(() => {
    clearProjectsCache();
    loadProjects();
  }, [loadProjects]);

  return { projects, loading, error, refetch };
}
