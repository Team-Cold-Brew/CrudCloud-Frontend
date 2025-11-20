import React, { useEffect, useState } from 'react'
import {
  Database,
  Plus,
  AlertCircle,
} from 'lucide-react'
import { Card, Button, Badge } from '@/components/common'
import api from '@/utils/api'
import { ENDPOINTS, ENGINES } from '@/types/constants'

const ENGINE_VERSIONS = {
  MySQL: '8.0',
  PostgreSQL: '15.0',
  MongoDB: '6.0',
  Redis: '7.0',
  Cassandra: '4.0',
  SQLServer: '2022',
}

const ENGINE_DESCRIPTIONS = {
  MySQL: 'Popular open-source relational database',
  PostgreSQL: 'Advanced open-source relational database',
  MongoDB: 'NoSQL document-oriented database',
  Redis: 'In-memory data structure store',
  Cassandra: 'Highly scalable distributed database',
  SQLServer: 'Enterprise relational database',
}

const ENGINE_ICONS = {
  MySQL: Database,
  PostgreSQL: Database,
  MongoDB: Database,
  Redis: Database,
  Cassandra: Database,
  SQLServer: Database,
}

export const AvailableEngines = () => {
  const [engines, setEngines] = useState([])
  const [loading, setLoading] = useState(true)
  const [creatingEngine, setCreatingEngine] = useState(null)

  useEffect(() => {
    const fetchEngines = async () => {
      try {
        // Fetch availability from backend
        const availabilityResponse = await api.get(ENDPOINTS.ENGINES.AVAILABILITY)
        const availabilityData = Array.isArray(availabilityResponse.data) ? availabilityResponse.data : []

        // Map availability data with engine details
        const engines = availabilityData.map((availability, index) => {
          const normalizedName = availability.name.replace(/\s+/g, '')
          return {
            id: index,
            name: availability.name,
            description: ENGINE_DESCRIPTIONS[normalizedName] || 'Database engine',
            version: ENGINE_VERSIONS[normalizedName] || 'N/A',
            status: availability.available ? 'Available' : 'Unavailable',
            available: availability.available,
            reason: availability.reason,
          }
        })
        setEngines(engines)
      } catch (err) {
        console.error('Failed to fetch engines:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchEngines()
  }, [])

  const handleCreateDatabase = async (engine) => {
    try {
      setCreatingEngine(engine.name)
      const token = localStorage.getItem('token')
      const userId = localStorage.getItem('userId')

      if (!userId) {
        console.error('User ID not found in localStorage')
        return
      }

      // Map engine name to DbType enum
      const dbTypeMap = {
        'MySQL': 'MYSQL',
        'PostgreSQL': 'POSTGRESQL',
        'MongoDB': 'MONGODB',
        'Redis': 'REDIS',
        'Cassandra': 'CASSANDRA',
        'SQLServer': 'SQLSERVER',
      }

      const payload = {
        userId: parseInt(userId),
        dbType: dbTypeMap[engine.name],
        name: `${engine.name}-instance`,
      }

      const response = await api.post(ENDPOINTS.DATABASES.CREATE, payload)
      console.log('Database created successfully:', response.data)
      // TODO: Navigate to instance details or show success message
    } catch (err) {
      console.error('Failed to create database:', err)
    } finally {
      setCreatingEngine(null)
    }
  }

  if (loading) {
    return <div className="text-center py-12">Loading engines...</div>
  }

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Available Engines</h1>
        <p className="text-text-secondary mt-1">Select a database engine to create a database</p>
      </div>

      {/* Engines grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {engines && engines.length > 0 ? (
          engines.map((engine) => {
            const Icon = ENGINE_ICONS[engine.name] || Database
            return (
              <Card key={engine.id} hover className="group">
                <div className="flex items-start justify-between mb-4">
                  <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  <Badge variant={engine.status === 'Available' ? 'success' : 'warning'}>
                    {engine.status}
                  </Badge>
                </div>

                <h3 className="font-semibold text-text-primary mb-1">{engine.name}</h3>
                <p className="text-text-secondary text-sm mb-3">{engine.description}</p>

                <div className="mb-4 pt-3 border-t border-border">
                  <p className="text-xs text-text-secondary">
                    <span className="font-medium">Version:</span> {engine.version}
                  </p>
                </div>

                <Button 
                  variant="primary" 
                  size="sm" 
                  className="w-full" 
                  disabled={!engine.available || creatingEngine === engine.name}
                  onClick={() => handleCreateDatabase(engine)}
                  title={engine.reason}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {creatingEngine === engine.name ? 'Creating...' : 'Create Database'}
                </Button>
              </Card>
            )
          })
        ) : (
          <div className="col-span-full py-12">
            <div className="flex flex-col items-center justify-center">
              <AlertCircle className="w-12 h-12 text-text-secondary mb-3" />
              <p className="text-text-secondary">No engines available</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
