import { LayoutDashboard, Database, Boxes, CreditCard } from 'lucide-react'

export const NAV_ITEMS = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Available Engines',
    href: '/engines',
    icon: Database,
  },
  {
    label: 'My Instances',
    href: '/instances',
    icon: Boxes,
  },
  {
    label: 'My Plan',
    href: '/plans',
    icon: CreditCard,
  },
]
