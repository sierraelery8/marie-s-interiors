import { Routes, Route, useLocation } from 'react-router-dom'

import Header from './components/Header'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import Inspiration from './pages/Inspiration'
import RoomDesigner from './pages/RoomDesigner'
import Projects from './pages/Projects'
import ProjectDetails from './pages/ProjectDetails'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

function App() {  
  const location = useLocation()

  const isSidebarPage = !['/', '/login', '/register'].includes(
    location.pathname
  )

  return (
    <>
      {isSidebarPage ? (
        <div className="interior-layout">
          <Sidebar />

          <div className="interior-content">
            <Routes>
              <Route path="/inspiration" element={<Inspiration />} />

              <Route
                path="/projects"
                element={
                  <ProtectedRoute>
                    <Projects />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/projects/:projectId"
                element={
                  <ProtectedRoute>
                    <ProjectDetails />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/room-designer"
                element={
                  <ProtectedRoute>
                    <RoomDesigner />
                  </ProtectedRoute>
                }
              />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </div>
      ) : (
        <>
          <Header />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </>
      )}
    </>
  )
}

export default App
