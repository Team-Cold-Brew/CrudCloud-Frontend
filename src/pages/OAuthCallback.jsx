import React, { useEffect, useState } from 'react'
import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import api from '@/utils/api'
import { ENDPOINTS } from '@/types/constants'

/**
 * OAuth Callback Handler
 * Receives authorization code from OAuth provider and exchanges it for JWT token
 */
export const OAuthCallback = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { setUser, setToken } = useAuth()
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const handleOAuthCallback = async () => {
      try {
        const code = searchParams.get('code')
        const state = searchParams.get('state')
        const errorParam = searchParams.get('error')
        const errorDescription = searchParams.get('error_description')

        // Handle OAuth provider error
        if (errorParam) {
          setError(errorDescription || 'OAuth provider rejected the authorization')
          setLoading(false)
          return
        }

        // Validate required parameters
        if (!code) {
          setError('Missing authorization code')
          setLoading(false)
          return
        }

        // Extract provider from state (format: "google_timestamp")
        let provider = 'google' // Default to google
        if (state && state.includes('_')) {
          provider = state.split('_')[0]
        }

        console.log(`Processing OAuth callback: provider=${provider}, code=${code}, state=${state}`)

        // Exchange authorization code for JWT token
        try {
          const response = await api.post(
            `/api/v1/auth/oauth/callback`,
            { code, state }
          )

          if (response.data?.token) {
            // Store token and user info
            setToken(response.data.token)
            setUser(response.data.user)

            console.log('OAuth authentication successful, redirecting to dashboard')
            // Redirect to dashboard after successful authentication
            setTimeout(() => {
              navigate('/dashboard')
            }, 500)
          } else {
            setError('No token received from authentication')
          }
        } catch (err) {
          console.error('Token exchange error:', err)
          const errorMessage = err.response?.data?.message || 'Failed to exchange authorization code for token'
          setError(errorMessage)
        }
      } finally {
        setLoading(false)
      }
    }

    handleOAuthCallback()
  }, [searchParams, navigate, setUser, setToken])

  return (
    <div className="min-h-screen bg-bg-base flex items-center justify-center p-4">
      <div className="w-full max-w-md text-center">
        {loading && (
          <div>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-text-primary font-medium">Completing authentication...</p>
            <p className="text-text-secondary text-sm mt-2">Please wait while we process your OAuth login</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h2 className="text-red-800 font-semibold mb-2">Authentication Failed</h2>
            <p className="text-red-700 text-sm mb-4">{error}</p>
            <button
              onClick={() => navigate('/login')}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition-colors"
            >
              Return to Login
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
