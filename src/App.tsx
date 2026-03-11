import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './styles/global.css'

// Pages
const Dashboard = React.lazy(() => import('./pages/Dashboard'))
const JobSearch = React.lazy(() => import('./pages/JobSearch'))
const Applications = React.lazy(() => import('./pages/Applications'))
const Analytics = React.lazy(() => import('./pages/Analytics'))

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <React.Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<JobSearch />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/analytics" element={<Analytics />} />
          </Routes>
        </React.Suspense>
      </div>
    </Router>
  )
}
