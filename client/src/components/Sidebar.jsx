import { useLocation, NavLink, useNavigate } from 'react-router-dom'
import { useState } from 'react'

import Profile from './Profile.jsx'
import Logo from './Logo.jsx'
import IconLabels from './mNavElements.jsx'
import NavElements from './NavElements.jsx'
import LogoutModal from './LogoutModal.jsx'

import { logout } from '../api/auth'
import { useAuth } from '../context/AuthContext.jsx'

// Icons
import HomeIcon from '../assets/home-11-stroke-rounded.jsx'
import MenuIcon from '../assets/coffee-02-stroke-rounded.jsx'
import InventoryIcon from '../assets/shipping-truck-02-stroke-rounded.jsx'
import SalesIcon from '../assets/clock-01-stroke-rounded.jsx'
import AccountsIcon from '../assets/user-stroke-rounded.jsx'
import SettingsIcon from '../assets/settings-01.jsx'
import LogoutIcon from '../assets/logout-03-stroke-rounded.jsx'

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { setUser } = useAuth()

  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)

  const currentPath = location.pathname

  const handleLogout = async () => {
    if (loggingOut) return

    setLoggingOut(true)

    try {
      await logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      localStorage.removeItem('role')

      setUser(null)

      setLoggingOut(false)
      setShowLogoutModal(false)

      navigate('/signin')
    }
  }

  const navItems = [
    { path: '/', Icon: HomeIcon, label: 'Home' },
    { path: '/menu', Icon: MenuIcon, label: 'Menu' },
    { path: '/products', Icon: InventoryIcon, label: 'Products' },
    { path: '/sales', Icon: SalesIcon, label: 'Sales' },
    { path: '/accounts', Icon: AccountsIcon, label: 'Accounts' },
    { path: '/settings', Icon: SettingsIcon, label: 'Settings' },
    { path: '/logout', Icon: LogoutIcon, label: 'Logout' },
  ]

  return (
    <div className="h-screen bg-tertiary w-[80%] sm:w-[120px]">
      <div className="flex-col w-full h-full items-center justify-between hidden sm:flex">
        <div className="flex flex-col items-center w-full">
          <Logo />

          {navItems.slice(0, -1).map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className="w-[70%] flex justify-center"
            >
              <NavElements
                Image={item.Icon}
                Label={item.label}
                isActive={currentPath === item.path}
                onClick={() => {}}
              />
            </NavLink>
          ))}
        </div>

        <div className="flex flex-col items-center">
          <NavElements
            Image={LogoutIcon}
            Label="Logout"
            isActive={false}
            onClick={() => setShowLogoutModal(true)}
          />
        </div>
      </div>

      {/* Logout Confirmation */}
      <LogoutModal
        isVisible={showLogoutModal}
        onClose={() => {
          if (!loggingOut) setShowLogoutModal(false)
        }}
        onConfirm={handleLogout}
      />
    </div>
  )
}
