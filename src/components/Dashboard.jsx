import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, CheckCircle, XCircle, AlertCircle, TrendingUp, Calendar, Clock3 } from 'lucide-react'
import { useAttendance } from '../hooks/useAttendance'
import { formatDate, formatTime, getTodayString } from '../utils/dateUtils'

function Dashboard({ user }) {
  const { todayRecord, checkIn, checkOut, getAttendanceStats } = useAttendance(user.id)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [message, setMessage] = useState({ text: '', type: '' })
  const [isProcessing, setIsProcessing] = useState(false)

  const stats = getAttendanceStats()

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleCheckIn = () => {
    setIsProcessing(true)
    setMessage({ text: '', type: '' })

    try {
      const result = checkIn()
      if (result.success) {
        setMessage({ text: 'Successfully checked in!', type: 'success' })
      } else {
        setMessage({ text: result.error, type: 'error' })
      }
    } catch (error) {
      setMessage({ text: 'An error occurred. Please try again.', type: 'error' })
    } finally {
      setIsProcessing(false)
    }
  }

  const handleCheckOut = () => {
    setIsProcessing(true)
    setMessage({ text: '', type: '' })

    try {
      const result = checkOut()
      if (result.success) {
        setMessage({ text: `Successfully checked out! Total hours: ${result.totalHours}`, type: 'success' })
      } else {
        setMessage({ text: result.error, type: 'error' })
      }
    } catch (error) {
      setMessage({ text: 'An error occurred. Please try again.', type: 'error' })
    } finally {
      setIsProcessing(false)
    }
  }

  const getStatusColor = () => {
    if (!todayRecord || !todayRecord.checkIn) return 'gray'
    if (todayRecord.checkOut) return 'green'
    return 'blue'
  }

  const getStatusText = () => {
    if (!todayRecord || !todayRecord.checkIn) return 'Not Checked In'
    if (todayRecord.checkOut) return 'Checked Out'
    return 'Checked In'
  }

  const getStatusIcon = () => {
    if (!todayRecord || !todayRecord.checkIn) return <XCircle className="w-6 h-6" />
    if (todayRecord.checkOut) return <CheckCircle className="w-6 h-6" />
    return <Clock className="w-6 h-6" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, {user.name}!
        </h1>
        <p className="text-lg text-gray-600">
          {formatDate(currentTime.toISOString())}
        </p>
      </motion.div>

      {/* Current Time Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="card text-center"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Clock3 className="w-8 h-8 text-primary-600" />
          <h2 className="text-2xl font-semibold text-gray-900">Current Time</h2>
        </div>
        <div className="text-4xl font-mono font-bold text-primary-600">
          {currentTime.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true
          })}
        </div>
      </motion.div>

      {/* Status and Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Current Status */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <AlertCircle className="w-5 h-5 text-gray-600" />
            <span>Today's Status</span>
          </h3>
          
          <div className={`inline-flex items-center space-x-3 px-4 py-3 rounded-lg ${
            getStatusColor() === 'gray' ? 'bg-gray-50 border-gray-200' :
            getStatusColor() === 'green' ? 'bg-green-50 border-green-200' :
            'bg-blue-50 border-blue-200'
          }`}>
            <div className={`${
              getStatusColor() === 'gray' ? 'text-gray-600' :
              getStatusColor() === 'green' ? 'text-green-600' :
              'text-blue-600'
            }`}>
              {getStatusIcon()}
            </div>
            <span className={`font-medium ${
              getStatusColor() === 'gray' ? 'text-gray-800' :
              getStatusColor() === 'green' ? 'text-green-800' :
              'text-blue-800'
            }`}>
              {getStatusText()}
            </span>
          </div>

          {todayRecord && (
            <div className="mt-4 space-y-2 text-sm text-gray-600">
              {todayRecord.checkIn && (
                <p>Check-in: {formatTime(todayRecord.checkIn)}</p>
              )}
              {todayRecord.checkOut && (
                <p>Check-out: {formatTime(todayRecord.checkOut)}</p>
              )}
              {todayRecord.totalHours && (
                <p className="font-medium text-gray-900">
                  Total hours: {todayRecord.totalHours} hours
                </p>
              )}
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="card"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          
          <div className="space-y-3">
            <motion.button
              onClick={handleCheckIn}
              disabled={isProcessing || (todayRecord && todayRecord.checkIn)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                todayRecord && todayRecord.checkIn
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-success-600 hover:bg-success-700 text-white shadow-md hover:shadow-lg active:scale-95'
              }`}
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
              ) : (
                'Check In'
              )}
            </motion.button>

            <motion.button
              onClick={handleCheckOut}
              disabled={isProcessing || !todayRecord || !todayRecord.checkIn || todayRecord.checkOut}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
                !todayRecord || !todayRecord.checkIn || todayRecord.checkOut
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-warning-600 hover:bg-warning-700 text-white shadow-md hover:shadow-lg active:scale-95'
              }`}
            >
              {isProcessing ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto" />
              ) : (
                'Check Out'
              )}
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="grid md:grid-cols-3 gap-6"
      >
        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-primary-100 rounded-lg mx-auto mb-3">
            <Calendar className="w-6 h-6 text-primary-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{stats.totalDays}</h3>
          <p className="text-gray-600">Total Days</p>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-success-100 rounded-lg mx-auto mb-3">
            <Clock className="w-6 h-6 text-success-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{stats.totalHours}</h3>
          <p className="text-gray-600">Total Hours</p>
        </div>

        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-warning-100 rounded-lg mx-auto mb-3">
            <TrendingUp className="w-6 h-6 text-warning-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{stats.averageHours}</h3>
          <p className="text-gray-600">Avg Hours/Day</p>
        </div>
      </motion.div>

      {/* Message Display */}
      <AnimatePresence>
        {message.text && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`p-4 rounded-lg border ${
              message.type === 'success'
                ? 'bg-green-50 border-green-200 text-green-800'
                : 'bg-red-50 border-red-200 text-red-800'
            }`}
          >
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Dashboard
