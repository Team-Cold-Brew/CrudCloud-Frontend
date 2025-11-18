import React, { useEffect, useState } from 'react'
import { TrendingUp, Boxes, CreditCard, AlertCircle } from 'lucide-react'
import { Card, Button } from '@/components/common'
import { useAuth } from '@/context/AuthContext'
import api from '@/utils/api'
import { ENDPOINTS } from '@/types/constants'

export const Dashboard = () => {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!user?.userId) {
          setLoading(false)
          return
        }
        const [instances, plan] = await Promise.all([
          api.get(ENDPOINTS.INSTANCES.LIST_USER(user.userId)),
          api.get(ENDPOINTS.PLANS.CURRENT),
        ])
        setData({
          instances: instances.data,
          plan: plan.data,
        })
      } catch (err) {
        console.error('Failed to fetch data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [user?.userId])

  if (loading) {
    return <div className="text-center py-12">Loading...</div>
  }

  const usage = data?.instances?.length || 0
  const limit = data?.plan?.maxDatabases || 0
  const usagePercent = Math.round((usage / limit) * 100)

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">Welcome back, {user?.username}!</h1>
        <p className="text-text-secondary mt-1">Manage your database instances</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Databases</p>
              <p className="text-2xl font-bold text-text-primary mt-1">
                {usage}/{limit}
              </p>
            </div>
            <Boxes className="w-8 h-8 text-primary opacity-20" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Current Plan</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{data?.plan?.name}</p>
            </div>
            <CreditCard className="w-8 h-8 text-primary opacity-20" />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm font-medium">Usage</p>
              <p className="text-2xl font-bold text-text-primary mt-1">{usagePercent}%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-primary opacity-20" />
          </div>
        </Card>
      </div>

      {/* Usage indicator */}
      {usage > 0 && (
        <Card>
          <h3 className="font-semibold text-text-primary mb-3">Database Usage</h3>
          <div className="w-full bg-border rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
          <p className="text-xs text-text-secondary mt-2">
            {usage} of {limit} databases used
          </p>
        </Card>
      )}

      {/* Upgrade prompt */}
      {usage === limit && (
        <Card className="border-warning bg-yellow-50">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-text-primary">Upgrade your plan</h4>
              <p className="text-sm text-text-secondary mt-1">
                You've reached your database limit. Upgrade to create more databases.
              </p>
              <Button variant="primary" size="sm" className="mt-3">
                View Plans
              </Button>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
