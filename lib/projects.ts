import React from 'react'
import { supabase } from './supabase'
import { MediaItem, Project } from '@/data/projects'

// Cache for projects data
let projectsCache: Project[] | null = null
let cacheTimestamp: number = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

// Transform database data to match existing Project interface
function transformProjectData(dbProject: any): Project {
  return {
    title: dbProject.title,
    slug: dbProject.slug,
    category: dbProject.categories?.map((c: any) => c.category) || [],
    description: dbProject.description,
    media: dbProject.media?.map((m: any) => ({
      type: m.type as 'image' | 'video',
      url: m.url
    })) || [],
    software: dbProject.software?.map((s: any) => s.software) || []
  }
}

// Fetch all projects with related data
export async function fetchProjects(): Promise<Project[]> {
  // Check cache first
  const now = Date.now()
  if (projectsCache && (now - cacheTimestamp) < CACHE_DURATION) {
    return projectsCache
  }

  try {
    // Fetch projects with all related data using joins
    const { data: projects, error } = await supabase
      .from('projects')
      .select(`
        *,
        media:project_media(
          type,
          url,
          order_index
        ),
        categories:project_categories(
          category
        ),
        software:project_software(
          software
        )
      `)
      .order('created_at', { ascending: true })

    if (error) {
      console.error('Error fetching projects:', error)
      throw error
    }

    if (!projects) {
      return []
    }

    // Sort media by order_index
    const processedProjects = projects.map(project => {
      const sortedMedia = project.media?.sort((a: any, b: any) => a.order_index - b.order_index) || []
      return {
        ...project,
        media: sortedMedia
      }
    })

    // Transform to match existing interface
    const transformedProjects = processedProjects.map(transformProjectData)
    
    // Update cache
    projectsCache = transformedProjects
    cacheTimestamp = now
    
    return transformedProjects
  } catch (error) {
    console.error('Failed to fetch projects:', error)
    // Return empty array on error to prevent app crash
    return []
  }
}

// Fetch a single project by slug
export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const { data: project, error } = await supabase
      .from('projects')
      .select(`
        *,
        media:project_media(
          type,
          url,
          order_index
        ),
        categories:project_categories(
          category
        ),
        software:project_software(
          software
        )
      `)
      .eq('slug', slug)
      .single()

    if (error) {
      console.error('Error fetching project:', error)
      return null
    }

    if (!project) {
      return null
    }

    // Sort media by order_index
    const sortedMedia = project.media?.sort((a: any, b: any) => a.order_index - b.order_index) || []
    const processedProject = {
      ...project,
      media: sortedMedia
    }

    return transformProjectData(processedProject)
  } catch (error) {
    console.error('Failed to fetch project by slug:', error)
    return null
  }
}

// Get all unique categories
export async function fetchCategories(): Promise<string[]> {
  try {
    const { data: categories, error } = await supabase
      .from('project_categories')
      .select('category')
      .order('category')

    if (error) {
      console.error('Error fetching categories:', error)
      return []
    }

    // Get unique categories
    const uniqueCategories = [...new Set(categories?.map(c => c.category) || [])]
    return uniqueCategories
  } catch (error) {
    console.error('Failed to fetch categories:', error)
    return []
  }
}

// Clear cache (useful for development or when data is updated)
export function clearProjectsCache(): void {
  projectsCache = null
  cacheTimestamp = 0
}

// Hook for React components to use projects data
export function useProjects() {
  const [projects, setProjects] = React.useState<Project[]>([])
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  const loadProjects = React.useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await fetchProjects()
      setProjects(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load projects')
    } finally {
      setLoading(false)
    }
  }, [])

  React.useEffect(() => {
    loadProjects()
  }, [loadProjects])

  const refetch = React.useCallback(() => {
    clearProjectsCache()
    loadProjects()
  }, [loadProjects])

  return { projects, loading, error, refetch }
}