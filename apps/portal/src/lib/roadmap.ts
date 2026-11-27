import { useQuery } from '@tanstack/react-query'
import { roadmapSchema, type Roadmap } from '@factronics/content'
import roadmapFallbackJson from '../../../../ROADMAP.json'

export const roadmapFallback: Roadmap = roadmapSchema.parse(roadmapFallbackJson)

async function fetchRoadmap(): Promise<Roadmap> {
  const response = await fetch(`${import.meta.env.BASE_URL}roadmap.json`, {
    cache: 'no-store',
  })
  if (!response.ok) {
    throw new Error(`No se pudo cargar roadmap.json (${response.status})`)
  }
  return roadmapSchema.parse(await response.json())
}

export function useRoadmap() {
  return useQuery({
    queryKey: ['roadmap'],
    queryFn: fetchRoadmap,
    initialData: roadmapFallback,
    staleTime: 5 * 60_000,
    retry: 1,
  })
}
