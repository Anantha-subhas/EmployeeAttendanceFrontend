import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import AttendanceHistory from './components/AttendanceHistory'
import Navbar from './components/Navbar'
import { useAuth } from './hooks/useAuth'

function App() {
  const { user, login, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gray-50">
      <AnimatePresence mode="wait">
        {user ? (
          <motion.div
            key="authenticated"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Navbar user={user} onLogout={logout} />
            <main className="container mx-auto px-4 py-8">
              <Routes>
                <Route path="/dashboard" element={<Dashboard user={user} />} />
                <Route path="/attendance" element={<AttendanceHistory user={user} />} />
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </main>
          </motion.div>
        ) : (
          <motion.div
            key="login"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Routes>
              <Route path="/login" element={<Login onLogin={login} />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
