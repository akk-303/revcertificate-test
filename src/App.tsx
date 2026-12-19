import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Navbar, Sidebar } from '@/components/layout/Navbar'
import { Dashboard } from '@/pages/Dashboard'
import { Editor } from '@/pages/Editor'
import { Certificate } from '@/pages/Certificate'
import { Settings } from '@/pages/Settings'

export const App = () => {
  return (
    <BrowserRouter>
      <div className="premium-page min-h-screen">
        <Navbar />
        <Sidebar />
        <main className="ml-64 pt-16 p-8 max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/editor" element={<Editor />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/certificate/:id" element={<Certificate />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
