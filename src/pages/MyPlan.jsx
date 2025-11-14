import React, { useEffect, useState } from 'react'
import { Check, AlertCircle } from 'lucide-react'
import { Card, Button, Badge } from '@/components/common'
import api from '@/utils/api'
import { ENDPOINTS, PLAN_TYPES } from '@/types/constants'

const PLAN_FEATURES = {
  FREE: ['2 Databases', 'Auto-generated DB names', 'Community support'],
  STANDARD: ['5 Databases', 'Custom DB names', 'Email support'],
  PREMIUM: ['10 Databases', 'Custom DB names', 'Priority support', 'Advanced analytics'],
}

export const MyPlan = () => {
  const [currentPlan, setCurrentPlan] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const response = await api.get(ENDPOINTS.PLANS.CURRENT)
        setCurrentPlan(response.data)
      } catch (err) {
        console.error('Failed to fetch plan:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPlan()
  }, [])

  if (loading) {
    return <div className="text-center py-12">Loading plan information...</div>
  }

  const plans = [
    {
      name: 'Free',
      type: PLAN_TYPES.FREE,
      price: 0,
      description: 'Perfect for getting started',
      features: PLAN_FEATURES.FREE,
    },
    {
      name: 'Standard',
      type: PLAN_TYPES.STANDARD,
      price: 19.99,
      description: 'For growing projects',
      features: PLAN_FEATURES.STANDARD,
    },
    {
      name: 'Premium',
      type: PLAN_TYPES.PREMIUM,
      price: 49.99,
      description: 'For production applications',
      features: PLAN_FEATURES.PREMIUM,
    },
  ]

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-primary">My Plan</h1>
        <p className="text-text-secondary mt-1">Upgrade or manage your subscription</p>
      </div>

      {/* Plans grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isCurrent = currentPlan?.name === plan.type
          return (
            <Card
              key={plan.type}
              className={`relative ${isCurrent ? 'border-2 border-primary bg-blue-50' : ''}`}
            >
              {isCurrent && (
                <div className="absolute top-0 right-0">
                  <Badge variant="success" className="rounded-bl-none rounded-tr-none">
                    Current
                  </Badge>
                </div>
              )}

              <div className="mb-4">
                <h3 className="text-xl font-bold text-text-primary">{plan.name}</h3>
                <p className="text-text-secondary text-sm mt-1">{plan.description}</p>
              </div>

              <div className="mb-6">
                {plan.price > 0 ? (
                  <>
                    <span className="text-3xl font-bold text-text-primary">${plan.price}</span>
                    <span className="text-text-secondary text-sm">/month</span>
                  </>
                ) : (
                  <span className="text-3xl font-bold text-text-primary">Free</span>
                )}
              </div>

              {/* Features */}
              <div className="mb-6 space-y-3">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                    <span className="text-text-primary text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Usage info */}
              <div className="mb-6 p-3 bg-bg-light rounded-lg">
                <p className="text-xs text-text-secondary font-medium">Usage</p>
                <p className="text-sm text-text-primary font-semibold mt-1">
                  {currentPlan?.databaseCount || 0}/{plan.name === 'Free' ? 2 : plan.name === 'Standard' ? 5 : 10} databases
                </p>
              </div>

              <Button
                variant={isCurrent ? 'secondary' : 'primary'}
                className="w-full"
                disabled={isCurrent}
              >
                {isCurrent ? 'Current Plan' : 'Upgrade'}
              </Button>
            </Card>
          )
        })}
      </div>

      {/* Billing history */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Billing History</h3>
        <div className="space-y-2">
          <p className="text-center text-text-secondary py-8">No billing history yet</p>
        </div>
      </Card>
    </div>
  )
}
