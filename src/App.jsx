import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from '@/context/AuthContext'
import { LayoutDashboard } from '@/components/layout'
import { LandingPage } from '@/pages/LandingPage'
import { LoginPage } from '@/pages/LoginPage'
import { RegisterPage } from '@/pages/RegisterPage'
import { OAuthCallback } from '@/pages/OAuthCallback'
import { Dashboard } from '@/pages/Dashboard'
import { AvailableEngines } from '@/pages/AvailableEngines'
import { MyDatabases } from '@/pages/MyInstances'
import { InstanceDetail } from '@/pages/InstanceDetail'
import { MyPlan } from '@/pages/MyPlan'

const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth()

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>
  }

  return user ? children : <Navigate to="/login" replace />
}

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/auth/oauth/callback" element={<OAuthCallback />} />

      <Route
        element={
          <PrivateRoute>
            <LayoutDashboard />
          </PrivateRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/engines" element={<AvailableEngines />} />
        <Route path="/instances" element={<MyDatabases />} />
        <Route path="/instances/:id" element={<InstanceDetail />} />
        <Route path="/plans" element={<MyPlan />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  )
}
