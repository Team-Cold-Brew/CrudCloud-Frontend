import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sun, Moon, Bell, LogOut, User } from 'lucide-react'
import clsx from 'clsx'
import { useAuth } from '@/context/AuthContext'

export const Navbar = () => {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'))
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleThemeToggle = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    if (newIsDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-border z-20">
      <div className="flex items-center justify-between h-full px-6 md:pl-72">
        {/* Logo */}
        <div className="hidden md:block">
          <h1 className="text-2xl font-bold text-primary">CrudCloud</h1>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 ml-auto">
          {/* Theme toggle */}
          <button
            onClick={handleThemeToggle}
            className="p-2 text-text-secondary hover:bg-bg-light rounded-lg transition-colors"
            title={isDark ? 'Light mode' : 'Dark mode'}
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {/* Notifications */}
          <button className="p-2 text-text-secondary hover:bg-bg-light rounded-lg transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full" />
          </button>

          {/* User menu */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 p-2 text-text-secondary hover:bg-bg-light rounded-lg transition-colors"
            >
              <User className="w-5 h-5" />
              <span className="text-sm font-medium hidden sm:inline">{user?.username}</span>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-border rounded-lg shadow-lg">
                <div className="p-3 border-b border-border">
                  <p className="text-sm font-medium text-text-primary">{user?.username}</p>
                  <p className="text-xs text-text-secondary">{user?.email}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-error hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
