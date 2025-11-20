import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Database, 
  Zap, 
  Shield, 
  Lock, 
  DollarSign, 
  BarChart3, 
  ChevronRight,
  CheckCircle2,
  Github,
  FileText,
  Cloud,
  Server,
  Rocket,
  Users,
  Globe,
  ArrowRight,
  Moon,
  Sun
} from 'lucide-react'
import { Button } from '@/components/common'

export const LandingPage = () => {
  const navigate = useNavigate()
  const [hoveredEngine, setHoveredEngine] = useState(null)
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const databaseEngines = [
    { name: 'MySQL', icon: '🐬', color: 'bg-blue-500' },
    { name: 'PostgreSQL', icon: '🐘', color: 'bg-indigo-500' },
    { name: 'MongoDB', icon: '🍃', color: 'bg-green-500' },
    { name: 'Redis', icon: '⚡', color: 'bg-red-500' },
    { name: 'Cassandra', icon: '🔷', color: 'bg-purple-500' },
    { name: 'SQL Server', icon: '🔶', color: 'bg-orange-500' }
  ]

  const features = [
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Fast & Simple',
      description: 'Create database instances in seconds. No complex configuration, no manual installations.',
      color: 'text-yellow-500'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Secure by Default',
      description: 'Auto-generated credentials, BCrypt hashed passwords, and one-click password rotation.',
      color: 'text-green-500'
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: 'Docker Containers',
      description: 'Each instance runs in its own isolated Docker container for maximum stability.',
      color: 'text-blue-500'
    },
    {
      icon: <DollarSign className="w-8 h-8" />,
      title: 'Flexible Plans',
      description: 'From FREE plan with 2 instances to PREMIUM with 10. Upgrade whenever you need.',
      color: 'text-emerald-500'
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: 'Intuitive Dashboard',
      description: 'Manage all your databases from one place with a modern and responsive interface.',
      color: 'text-purple-500'
    },
    {
      icon: <Server className="w-8 h-8" />,
      title: 'Complete REST API',
      description: 'Robust Spring Boot backend with documented endpoints for full integration.',
      color: 'text-indigo-500'
    }
  ]

  const plans = [
    {
      name: 'FREE',
      price: '$0',
      period: 'Forever free',
      instances: '2 instances',
      features: [
        'Up to 2 databases',
        'All engines available',
        'Secure credentials',
        'Full dashboard',
        'Community support'
      ],
      color: 'border-gray-300 dark:border-gray-600',
      buttonVariant: 'outline'
    },
    {
      name: 'STANDARD',
      price: '$5.000',
      period: '/month',
      instances: '5 instances',
      features: [
        'Up to 5 databases',
        'All engines available',
        'Password rotation',
        'Priority support',
        'Credentials export',
        'Full API access'
      ],
      color: 'border-primary',
      buttonVariant: 'primary',
      popular: true
    },
    {
      name: 'PREMIUM',
      price: '$8.000',
      period: '/month',
      instances: '10 instances',
      features: [
        'Up to 10 databases',
        'All engines available',
        'Advanced management',
        '24/7 priority support',
        'Automatic backups',
        'Metrics & analytics',
        'Unlimited API access'
      ],
      color: 'border-purple-500',
      buttonVariant: 'outline'
    }
  ]

  const stats = [
    { value: '6', label: 'DB Engines', icon: <Database className="w-5 h-5" /> },
    { value: '100%', label: 'Secure', icon: <Lock className="w-5 h-5" /> },
    { value: '<30s', label: 'Deploy', icon: <Rocket className="w-5 h-5" /> },
    { value: '24/7', label: 'Availability', icon: <Globe className="w-5 h-5" /> }
  ]

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <Database className="w-8 h-8 text-primary" />
                <span className="text-xl font-bold text-gray-900 dark:text-white">CrudCloud</span>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <a href="#features" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                  Features
                </a>
                <a href="#engines" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                  Engines
                </a>
                <a href="#pricing" className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors">
                  Pricing
                </a>
                <a 
                  href="https://docs.cold-brew.crudzaso.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-600 dark:text-gray-300 hover:text-primary transition-colors"
                >
                  Docs
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={toggleDarkMode}
                  className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  aria-label="Toggle dark mode"
                >
                  {darkMode ? (
                    <Sun className="w-5 h-5 text-yellow-500" />
                  ) : (
                    <Moon className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigate('/login')}
                >
                  Sign In
                </Button>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={() => navigate('/register')}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 bg-primary/10 dark:bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Rocket className="w-4 h-4" />
                <span>Cloud Database Management</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6">
                Deploy databases
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                  in seconds
                </span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
                Create, manage, and scale your databases effortlessly. 
                We support MySQL, PostgreSQL, MongoDB, Redis, and more. 
                All from an intuitive dashboard.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
                <Button 
                  variant="primary" 
                  size="lg"
                  onClick={() => navigate('/register')}
                  className="group"
                >
                  Start Free
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => window.open('https://docs.cold-brew.crudzaso.com/', '_blank')}
                  className="border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  View Documentation
                </Button>
              </div>
              
              {/* Stats */}
              <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                {stats.map((stat, index) => (
                  <div 
                    key={index}
                    className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex items-center justify-center mb-2 text-primary">
                      {stat.icon}
                    </div>
                    <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Everything you need
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Professional tools to manage your databases effortlessly
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group p-8 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:bg-white dark:hover:bg-gray-700 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-200 dark:hover:border-gray-600"
                >
                  <div className={`${feature.color} mb-4 group-hover:scale-110 transition-transform`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Database Engines Section */}
        <section id="engines" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Database Engines
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                We support the most popular engines on the market
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {databaseEngines.map((engine, index) => (
                <div
                  key={index}
                  onMouseEnter={() => setHoveredEngine(index)}
                  onMouseLeave={() => setHoveredEngine(null)}
                  className={`
                    relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-md 
                    hover:shadow-2xl hover:-translate-y-2 transition-all duration-300
                    cursor-pointer border-2 border-transparent hover:border-primary
                    ${hoveredEngine === index ? 'scale-105' : ''}
                  `}
                >
                  <div className="text-center">
                    <div className="text-5xl mb-4">{engine.icon}</div>
                    <div className="font-semibold text-gray-900 dark:text-white">{engine.name}</div>
                  </div>
                  <div className={`
                    absolute inset-0 ${engine.color} opacity-0 
                    ${hoveredEngine === index ? 'opacity-10' : ''} 
                    rounded-2xl transition-opacity duration-300
                  `} />
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button 
                variant="primary"
                onClick={() => navigate('/register')}
              >
                Explore Engines
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Plans for everyone
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Start free and scale according to your needs
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {plans.map((plan, index) => (
                <div
                  key={index}
                  className={`
                    relative bg-white dark:bg-gray-800 rounded-2xl p-8 border-2 ${plan.color}
                    ${plan.popular ? 'shadow-2xl scale-105' : 'shadow-md'}
                    hover:shadow-xl transition-all duration-300
                  `}
                >
                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline justify-center mb-1">
                      <span className="text-5xl font-bold text-gray-900 dark:text-white">
                        {plan.price}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400 ml-2">{plan.period}</span>
                    </div>
                    <div className="text-primary font-medium">{plan.instances}</div>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircle2 className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Button 
                    variant={plan.buttonVariant}
                    className={`w-full ${plan.buttonVariant === 'outline' ? 'border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800' : ''}`}
                    onClick={() => navigate('/register')}
                  >
                    {plan.name === 'FREE' ? 'Start Free' : 'Choose Plan'}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-purple-600">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-white mb-6">
              Ready to get started?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join developers who already trust CrudCloud to manage their databases
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Button 
                variant="outline"
                size="lg"
                className="bg-white text-primary hover:bg-gray-50 border-white"
                onClick={() => navigate('/register')}
              >
                Create free account
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="text-white border-white hover:bg-white/10"
                onClick={() => window.open('https://docs.cold-brew.crudzaso.com/', '_blank')}
              >
                View documentation
              </Button>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 dark:bg-black text-gray-400 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <Database className="w-6 h-6 text-primary" />
                  <span className="text-lg font-bold text-white">CrudCloud</span>
                </div>
                <p className="text-sm">
                  Cloud database management, simple and fast.
                </p>
              </div>
              
              <div>
                <h4 className="text-white font-semibold mb-4">Product</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#features" className="hover:text-primary transition-colors">Features</a></li>
                  <li><a href="#engines" className="hover:text-primary transition-colors">Engines</a></li>
                  <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-white font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a 
                      href="https://docs.cold-brew.crudzaso.com/" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Documentation
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://docs.cold-brew.crudzaso.com/docs/intro" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Guides
                    </a>
                  </li>
                  <li>
                    <a 
                      href="https://api.cold-brew.crudzaso.com/" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      API
                    </a>
                  </li>
                </ul>
              </div>
              
              <div>
                <h4 className="text-white font-semibold mb-4">Community</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a 
                      href="https://github.com/Team-Cold-Brew" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors flex items-center"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 dark:border-gray-700 pt-8 text-center text-sm">
              <p>© 2025 Team Cold Brew. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
