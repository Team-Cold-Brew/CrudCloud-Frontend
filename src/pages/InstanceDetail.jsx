import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Copy, Eye, EyeOff, AlertCircle, ChevronRight } from 'lucide-react'
import { Card, Button, Badge } from '@/components/common'
import { copyToClipboard, formatDate } from '@/utils/helpers'
import api from '@/utils/api'
import { ENDPOINTS } from '@/types/constants'

export const InstanceDetail = () => {
  const { id } = useParams()
  const [instance, setInstance] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [copied, setCopied] = useState(null)

  useEffect(() => {
    const fetchInstance = async () => {
      try {
        const response = await api.get(ENDPOINTS.INSTANCES.GET(id))
        setInstance(response.data)
      } catch (err) {
        console.error('Failed to fetch instance:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchInstance()
  }, [id])

  const handleCopy = async (text, label) => {
    const success = await copyToClipboard(text)
    if (success) {
      setCopied(label)
      setTimeout(() => setCopied(null), 2000)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading instance...</div>
  }

  if (!instance) {
    return (
      <div className="text-center py-12">
        <AlertCircle className="w-12 h-12 text-error mx-auto mb-3 opacity-50" />
        <p className="text-error">Instance not found</p>
      </div>
    )
  }

  const CredentialField = ({ label, value, type = 'text' }) => (
    <Card className="flex items-center justify-between group">
      <div>
        <p className="text-text-secondary text-sm font-medium">{label}</p>
        <p className="font-mono text-text-primary mt-1">
          {type === 'password' && !showPassword ? '••••••••' : value}
        </p>
      </div>
      <button
        onClick={() => handleCopy(value, label)}
        className="p-2 text-text-secondary hover:text-primary group-hover:bg-bg-light rounded transition-colors"
      >
        <Copy className="w-4 h-4" />
      </button>
      {copied === label && (
        <span className="text-xs text-success font-medium">Copied!</span>
      )}
    </Card>
  )

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-text-secondary">
        <span>Instances</span>
        <ChevronRight className="w-4 h-4" />
        <span className="text-text-primary font-medium">{instance.databaseName}</span>
      </div>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{instance.databaseName}</h1>
          <p className="text-text-secondary mt-1">{instance.engine} Instance</p>
        </div>
        <Badge variant={instance.status === 'RUNNING' ? 'success' : 'warning'}>
          {instance.status}
        </Badge>
      </div>

      {/* Credentials */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">Connection Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <CredentialField label="Host" value={instance.host} />
          <CredentialField label="Port" value={instance.port} />
          <CredentialField label="Username" value={instance.username} />
          <div className="relative">
            <CredentialField label="Password" value={instance.password} type="password" />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-12 top-0 bottom-0 p-2 text-text-secondary hover:text-primary transition-colors"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button variant="primary">
          Download Credentials PDF
        </Button>
        <Button variant="secondary">
          Rotate Password
        </Button>
        <Button variant="danger">
          Delete Instance
        </Button>
      </div>

      {/* Info */}
      <Card className="bg-blue-50 border-info">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-info flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-text-primary">Important</p>
            <p className="text-sm text-text-secondary mt-1">
              Save your credentials in a secure location. You can regenerate your password anytime from the Rotate Password option.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
