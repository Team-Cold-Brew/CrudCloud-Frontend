import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Github, Mail, AlertCircle } from 'lucide-react'
import { Card, Button, Input, Select } from '@/components/common'
import { useAuth } from '@/context/AuthContext'
import { ENDPOINTS } from '@/types/constants'
import { isValidEmail, isStrongPassword } from '@/utils/helpers'

export const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'INDIVIDUAL',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const { register } = useAuth()
  const navigate = useNavigate()

  const userTypeOptions = [
    { value: 'INDIVIDUAL', label: 'Individual' },
    { value: 'ORGANIZATION', label: 'Organization' },
  ]

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (!isStrongPassword(formData.password)) {
      newErrors.password =
        'Password must be at least 8 characters with uppercase, number, and special character'
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    try {
      await register(formData.email, formData.password, formData.name, formData.userType)
      navigate('/dashboard')
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Registration failed'
      setErrors({ submit: errorMsg })
    } finally {
      setLoading(false)
    }
  }

  const handleOAuthRegister = (provider) => {
    // Store the redirect URL and send code/state to backend
    const redirectUri = `${window.location.origin}/auth/oauth/callback`
    const oauthUrl = `${import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1'}${ENDPOINTS.AUTH.OAUTH_LOGIN(provider)}?redirectUri=${encodeURIComponent(redirectUri)}`
    window.location.href = oauthUrl
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-slideUp">
        <Card className="shadow-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary mb-2">CrudCloud</h1>
            <p className="text-text-secondary">Create your account</p>
          </div>

          {errors.submit && (
            <div className="mb-4 p-3 bg-red-50 border border-error rounded-lg flex gap-2">
              <AlertCircle className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
              <p className="text-sm text-error">{errors.submit}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={errors.name}
            />

            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              name="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />

            <Select
              label="Account Type"
              options={userTypeOptions}
              value={formData.userType}
              onChange={(value) =>
                setFormData((prev) => ({ ...prev, userType: value }))
              }
            />

            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              name="password"
              value={formData.password}
              onChange={handleChange}
              error={errors.password}
            />

            {formData.password && (
              <div className="text-xs text-text-secondary space-y-1">
                <p>Password requirements:</p>
                <ul className="list-disc list-inside">
                  <li className={formData.password.length >= 8 ? 'text-success' : ''}>
                    At least 8 characters
                  </li>
                  <li className={/[A-Z]/.test(formData.password) ? 'text-success' : ''}>
                    One uppercase letter
                  </li>
                  <li className={/\d/.test(formData.password) ? 'text-success' : ''}>
                    One number
                  </li>
                  <li className={/\W/.test(formData.password) ? 'text-success' : ''}>
                    One special character
                  </li>
                </ul>
              </div>
            )}

            <Input
              label="Confirm Password"
              type="password"
              placeholder="••••••••"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />

            <label className="flex items-start gap-2">
              <input type="checkbox" className="w-4 h-4 rounded border-border mt-1" required />
              <span className="text-sm text-text-secondary">
                I agree to the{' '}
                <Link to="#" className="text-primary hover:text-primary-dark">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="#" className="text-primary hover:text-primary-dark">
                  Privacy Policy
                </Link>
              </span>
            </label>

            <Button type="submit" loading={loading} className="w-full">
              Create Account
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-text-secondary">Or sign up with</span>
            </div>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-2">
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              icon={Mail}
              onClick={() => handleOAuthRegister('google')}
            >
              Google
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="w-full"
              icon={Github}
              onClick={() => handleOAuthRegister('github')}
            >
              GitHub
            </Button>
          </div>

          <p className="mt-6 text-center text-text-secondary">
            Already have an account?{' '}
            <Link to="/login" className="text-primary hover:text-primary-dark font-medium">
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
