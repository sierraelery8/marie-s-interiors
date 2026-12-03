import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { AuthProvider } from '../contexts/AuthContext'
import { ProjectProvider } from '../contexts/ProjectContext'
import ProjectDetails from './ProjectDetails'

function renderProjectDetails() {
  localStorage.clear()
  localStorage.setItem('authUser', JSON.stringify({
    id: 'test-user-1',
    username: 'Test User',
    email: 'test@example.com',
    role: 'regular',
  }))
  localStorage.setItem('authToken', 'mock_test_token')
  localStorage.setItem(
    'authExpiresAt',
    (Date.now() + 60 * 60 * 1000).toString()
  )

  return render(
    <MemoryRouter initialEntries={['/projects/1']}>
      <AuthProvider>
        <ProjectProvider>
          <Routes>
            <Route
              path="/projects/:projectId"
              element={<ProjectDetails />}
            />
          </Routes>
        </ProjectProvider>
      </AuthProvider>
    </MemoryRouter>
  )
}

describe('Project Details Page', () => {
  it('displays the project details', () => {
    renderProjectDetails()

    expect(
      screen.getByRole('heading', { name: /the living room refresh/i })
    ).toBeInTheDocument()
  })

  it('displays the project progress', () => {
    renderProjectDetails()

    expect(screen.getByText('65%')).toBeInTheDocument()
  })

  it('displays the project notes section', () => {
    renderProjectDetails()

    expect(
      screen.getByRole('heading', { name: /my project notes/i })
    ).toBeInTheDocument()
  })
})
