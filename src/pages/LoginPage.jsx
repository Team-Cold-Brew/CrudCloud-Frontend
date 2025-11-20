import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Github, Mail, AlertCircle } from 'lucide-react'
import { Card, Button, Input } from '@/components/common'
import { useAuth } from '@/context/AuthContext'
import { ENDPOINTS } from '@/types/constants'
import api from '@/utils/api'

export const LoginPage = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!email) newErrors.email = 'Email is required'
    if (!password) newErrors.password = 'Password is required'

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    try {
      await login(email, password)
      navigate('/dashboard')
    } catch (err) {
      setErrors({ submit: 'Login failed. Please check your credentials.' })
    } finally {
      setLoading(false)
    }
  }

  const handleOAuthLogin = async (provider) => {
    try {
      // Step 1: Get authorization URL from backend
      // Use simple redirect URI without provider - provider is passed via state or stored separately
      const redirectUri = `${window.location.origin}/auth/oauth/callback`
      const response = await api.get(ENDPOINTS.AUTH.OAUTH_AUTHORIZE(provider), {
        params: { redirectUri }
      })
      
      if (response.data?.authorizationUrl) {
        // Step 2: Redirect to OAuth provider
        window.location.href = response.data.authorizationUrl
      } else {
        setErrors({ submit: 'Failed to get authorization URL' })
      }
    } catch (err) {
      console.error('OAuth authorization error:', err)
      setErrors({ submit: 'Failed to initiate OAuth login' })
    }
  }

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-slideUp">
        <Card className="shadow-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">CrudCloud</h1>
            <p className="text-text-secondary">Sign in to your account</p>
          </div>

          {errors.submit && (
            <div className="mb-4 p-3 bg-red-50 border border-error rounded-lg flex gap-2">
              <AlertCircle className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
              <p className="text-sm text-error">{errors.submit}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (errors.email) setErrors({ ...errors, email: '' })
              }}
              error={errors.email}
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (errors.password) setErrors({ ...errors, password: '' })
              }}
              error={errors.password}
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="w-4 h-4 rounded border-border" />
                <span className="text-sm text-text-secondary">Remember me</span>
              </label>
              <Link to="#" className="text-sm text-primary hover:text-primary-dark">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" loading={loading} className="w-full">
              Sign in
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-text-secondary">Or continue with</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-2">
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              icon={Mail}
              onClick={() => handleOAuthLogin('google')}
            >
              Google
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              icon={Github}
              onClick={() => handleOAuthLogin('github')}
            >
              GitHub
            </Button>
          </div>

          <p className="mt-6 text-center text-text-secondary">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary hover:text-primary-dark font-medium">
              Sign up
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
