import React, { useEffect, useState } from 'react'
import { Eye, Pause, Play, Trash2, RotateCw, Download, AlertCircle } from 'lucide-react'
import { Card, Button, Badge } from '@/components/common'
import { formatRelativeDate, getStatusColor, getStatusIcon } from '@/utils/helpers'
import { useAuth } from '@/context/AuthContext'
import api from '@/utils/api'
import { ENDPOINTS, DATABASE_STATUS } from '@/types/constants'

export const MyDatabases = () => {
  const { user } = useAuth()
  const [databases, setDatabases] = useState([])
  const [loading, setLoading] = useState(true)
  const [sortBy, setSortBy] = useState('createdAt')

  useEffect(() => {
    const fetchDatabases = async () => {
      try {
        if (!user?.userId) {
          setLoading(false)
          return
        }
        const response = await api.get(ENDPOINTS.INSTANCES.LIST_USER(user.userId))
        setDatabases(response.data)
      } catch (err) {
        console.error('Failed to fetch databases:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchDatabases()
  }, [user?.userId])

  const sortedDatabases = [...databases].sort((a, b) => {
    if (sortBy === 'name') return a.engine.localeCompare(b.engine)
    if (sortBy === 'status') return a.status.localeCompare(b.status)
    return new Date(b.createdAt) - new Date(a.createdAt)
  })

  if (loading) {
    return <div className="text-center py-12">Loading databases...</div>
  }

  if (databases.length === 0) {
    return (
      <div className="space-y-6 animate-fadeIn">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">My Databases</h1>
          <p className="text-text-secondary mt-1">Manage your databases</p>
        </div>

        <Card className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-text-secondary mx-auto mb-3 opacity-50" />
          <p className="text-text-secondary mb-4">No databases yet</p>
          <Button variant="primary" onClick={() => window.location.href = '/engines'}>
            Create Your First Database
          </Button>
        </Card>
      </div>
    )
  }

  const getStatusVariant = (status) => {
    if (status === DATABASE_STATUS.RUNNING) return 'success'
    if (status === DATABASE_STATUS.CREATING) return 'warning'
    if (status === DATABASE_STATUS.SUSPENDED) return 'neutral'
    return 'error'
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">My Databases</h1>
          <p className="text-text-secondary mt-1">Manage your databases</p>
        </div>
        <Button variant="primary" onClick={() => window.location.href = '/engines'}>
          Create Database
        </Button>
      </div>

      {/* Sort options */}
      <div className="flex gap-2">
        {['createdAt', 'name', 'status'].map((option) => (
          <button
            key={option}
            onClick={() => setSortBy(option)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              sortBy === option
                ? 'bg-primary text-white'
                : 'bg-border text-text-primary hover:bg-gray-300'
            }`}
          >
            {option === 'createdAt' ? 'Date' : option.charAt(0).toUpperCase() + option.slice(1)}
          </button>
        ))}
      </div>

      {/* Databases table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 font-semibold text-text-primary">Engine</th>
              <th className="text-left py-3 px-4 font-semibold text-text-primary">Name</th>
              <th className="text-left py-3 px-4 font-semibold text-text-primary">Status</th>
              <th className="text-left py-3 px-4 font-semibold text-text-primary">Created</th>
              <th className="text-right py-3 px-4 font-semibold text-text-primary">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedDatabases.map((database) => (
              <tr key={database.id} className="border-b border-border hover:bg-bg-light transition-colors">
                <td className="py-3 px-4 font-medium text-text-primary">{database.engine}</td>
                <td className="py-3 px-4 text-text-secondary">{database.databaseName}</td>
                <td className="py-3 px-4">
                  <Badge variant={getStatusVariant(database.status)}>
                    {database.status}
                  </Badge>
                </td>
                <td className="py-3 px-4 text-text-secondary">
                  {formatRelativeDate(database.createdAt)}
                </td>
                <td className="py-3 px-4">
                  <div className="flex justify-end gap-1">
                    <button className="p-1.5 hover:bg-blue-100 text-primary rounded transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                    {database.status === DATABASE_STATUS.RUNNING ? (
                      <button className="p-1.5 hover:bg-yellow-100 text-warning rounded transition-colors">
                        <Pause className="w-4 h-4" />
                      </button>
                    ) : (
                      <button className="p-1.5 hover:bg-green-100 text-success rounded transition-colors">
                        <Play className="w-4 h-4" />
                      </button>
                    )}
                    <button className="p-1.5 hover:bg-blue-100 text-primary rounded transition-colors">
                      <RotateCw className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 hover:bg-red-100 text-error rounded transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
