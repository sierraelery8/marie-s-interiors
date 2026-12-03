
import { createContext, useContext, useEffect, useState } from 'react'
import { useAuth } from './AuthContext'

const ProjectContext = createContext(null)

const LEGACY_PROJECTS_KEY = 'marieProjects'
const MIGRATION_KEY = 'marieProjectsMigrated'

const initialProjects = [
  {
    id: '1',
    name: 'The Living Room Refresh',
    room: 'Living Room',
    status: 'In Progress',
    progress: 65,
    description: 'A warm, inviting space with natural textures and thoughtful details.',
    timeline: 'October - December 2026',
    designerNote: 'The design direction is coming together beautifully. We are finalizing the furniture selections.',
  },
  {
    id: '2',
    name: 'A Peaceful Bedroom',
    room: 'Bedroom',
    status: 'Planning',
    progress: 25,
    description: 'A calming bedroom retreat with soft colors and cozy finishes.',
    timeline: 'November 2026 - January 2027',
    designerNote: 'We are currently exploring color palettes and material options for your bedroom.',
  },
  {
    id: '3',
    name: 'The Modern Kitchen',
    room: 'Kitchen',
    status: 'Completed',
    progress: 100,
    description: 'A functional kitchen with a clean look and timeless finishes.',
    timeline: 'June - September 2026',
    designerNote: 'Your kitchen project is complete! We hope you love your new space.',
  },
]

function UserProjectProvider({ children, user }) {
  const storageKey = `marieProjects:${user.id}`

  const [projects, setProjects] = useState(() => {
    try {
      const savedUserProjects = localStorage.getItem(storageKey)

      if (savedUserProjects) {
        return JSON.parse(savedUserProjects)
      }

      // Preserve existing unassigned projects for the first account.
      const migrationCompleted = localStorage.getItem(MIGRATION_KEY)
      const legacyProjects = localStorage.getItem(LEGACY_PROJECTS_KEY)

      if (!migrationCompleted && legacyProjects) {
        const parsedProjects = JSON.parse(legacyProjects)

        if (Array.isArray(parsedProjects)) {
          localStorage.setItem(MIGRATION_KEY, 'true')
          return parsedProjects
        }
      }

      return initialProjects
    } catch {
      return initialProjects
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(projects))
    } catch (error) {
      console.error('Unable to save projects:', error)
    }
  }, [projects, storageKey])

  function addProject(project) {
    const newProject = {
      ...project,
      id: Date.now().toString(),
      status: 'Planning',
      progress: 0,
      description: project.description || 'A new interior design project.',
      timeline: 'To be determined',
      designerNote: 'Your project is getting started!',
      projectNotes: '',
    }

    setProjects((currentProjects) => [...currentProjects, newProject])
  }

  function updateProject(projectId, updates) {
    setProjects((currentProjects) =>
      currentProjects.map((project) =>
        project.id === projectId
          ? { ...project, ...updates }
          : project,
      ),
    )
  }

  return (
    <ProjectContext.Provider value={{ projects, addProject, updateProject }}>
      {children}
    </ProjectContext.Provider>
  )
}

export function ProjectProvider({ children }) {
  const { user } = useAuth()

  if (!user) {
    return (
      <ProjectContext.Provider
        value={{ projects: [], addProject: () => {}, updateProject: () => {} }}
      >
        {children}
      </ProjectContext.Provider>
    )
  }

  return (
    <UserProjectProvider key={user.id} user={user}>
      {children}
    </UserProjectProvider>
  )
}

// This hook is intentionally exported alongside the provider.
// eslint-disable-next-line react-refresh/only-export-components
export function useProjects() {
  return useContext(ProjectContext)
}