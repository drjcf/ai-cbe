"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Award,
  TrendingUp,
  FileCheck,
  BookOpen,
  Menu,
  X
} from 'lucide-react'
import { useState } from 'react'

const menuItems = [
  {
    name: 'Dashboard',
    href: '/',
    icon: LayoutDashboard,
    description: 'Overview and quick access'
  },
  {
    name: 'CBE Assessment',
    href: '/api/cbe-assessment',
    icon: FileCheck,
    description: 'Competency-based evaluation'
  },
  {
    name: 'Trust Assessment',
    href: '/trust-assessment',
    icon: Award,
    description: 'External validation mechanisms'
  },
  {
    name: 'Trust Mechanisms',
    href: '/trust-mechanisms',
    icon: Award,
    description: 'Maturity model & taxonomy'
  },
  {
    name: 'Quality Improvement',
    href: '/quality-improvement',
    icon: TrendingUp,
    description: 'CBE transformation tools'
  },
  {
    name: 'Resources',
    href: '/resources',
    icon: BookOpen,
    description: 'Documentation and guides'
  }
]

export default function Sidebar() {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
      >
        {isCollapsed ? <Menu className="w-6 h-6" /> : <X className="w-6 h-6" />}
      </button>

      {/* Sidebar */}
      <aside
        className={`
          fixed left-0 top-0 h-full bg-gradient-to-b from-blue-900 to-blue-950 text-white
          transition-all duration-300 z-40
          ${isCollapsed ? '-translate-x-full lg:translate-x-0 lg:w-20' : 'w-72'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo/Header */}
          <div className="p-6 border-b border-blue-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6" />
              </div>
              {!isCollapsed && (
                <div>
                  <h1 className="font-bold text-lg">AI CBE</h1>
                  <p className="text-xs text-blue-300">Assessment Suite</p>
                </div>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center gap-3 p-3 rounded-lg transition-all
                    ${isActive
                      ? 'bg-blue-600 shadow-lg'
                      : 'hover:bg-blue-800/50'
                    }
                    ${isCollapsed ? 'justify-center' : ''}
                  `}
                  title={isCollapsed ? item.name : ''}
                >
                  <Icon className={`flex-shrink-0 ${isCollapsed ? 'w-6 h-6' : 'w-5 h-5'}`} />
                  {!isCollapsed && (
                    <div className="flex-1">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-blue-300">{item.description}</div>
                    </div>
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-blue-800">
            {!isCollapsed && (
              <div className="text-xs text-blue-300">
                <p className="mb-1">Based on C-BEN Framework</p>
                <p>Version 1.0.0</p>
              </div>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="hidden lg:flex items-center justify-center w-full mt-2 p-2 hover:bg-blue-800/50 rounded-lg transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {!isCollapsed && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsCollapsed(true)}
        />
      )}
    </>
  )
}
