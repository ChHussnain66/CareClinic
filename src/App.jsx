import { useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import ResourcePage from './components/ResourcePage'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import Reports from './pages/Reports'
import { resources } from './resources'

export default function App() {
  const [loggedIn, setLoggedIn] = useState(Boolean(localStorage.getItem('careclinic-token')))

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout onLogout={() => setLoggedIn(false)} />}>
          <Route index element={<Dashboard />} />
          {resources.map((resource) => (
            <Route key={resource.path} path={resource.path} element={<ResourcePage key={resource.path} config={resource} />} />
          ))}
          <Route path="reports" element={<Reports />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
