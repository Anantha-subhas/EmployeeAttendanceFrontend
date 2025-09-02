import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Clock, TrendingUp, Filter, Search, Download } from 'lucide-react'
import { useAttendance } from '../hooks/useAttendance'
import { formatDate, formatTime, formatShortDate } from '../utils/dateUtils'

function AttendanceHistory({ user }) {
  const { attendanceRecords, getAttendanceStats } = useAttendance(user.id)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [sortBy, setSortBy] = useState('date')
  const [sortOrder, setSortOrder] = useState('desc')

  const stats = getAttendanceStats()

  const filteredAndSortedRecords = useMemo(() => {
    let filtered = attendanceRecords

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(record => {
        const date = formatShortDate(record.date)
        return date.toLowerCase().includes(searchTerm.toLowerCase())
      })
    }

    // Apply status filter
    if (filterStatus !== 'all') {
      filtered = filtered.filter(record => {
        if (filterStatus === 'completed') return record.checkOut
        if (filterStatus === 'incomplete') return record.checkIn && !record.checkOut
        if (filterStatus === 'missed') return !record.checkIn
        return true
      })
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue, bValue
      
      switch (sortBy) {
        case 'date':
          aValue = new Date(a.date)
          bValue = new Date(b.date)
          break
        case 'checkIn':
          aValue = a.checkIn ? new Date(a.checkIn) : new Date(0)
          bValue = b.checkIn ? new Date(b.checkIn) : new Date(0)
          break
        case 'checkOut':
          aValue = a.checkOut ? new Date(a.checkOut) : new Date(0)
          bValue = b.checkOut ? new Date(b.checkOut) : new Date(0)
          break
        case 'hours':
          aValue = a.totalHours || 0
          bValue = b.totalHours || 0
          break
        default:
          aValue = new Date(a.date)
          bValue = new Date(b.date)
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    return filtered
  }, [attendanceRecords, searchTerm, filterStatus, sortBy, sortOrder])

  const getStatusBadge = (record) => {
    if (!record.checkIn) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
          Missed
        </span>
      )
    }
    if (!record.checkOut) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          In Progress
        </span>
      )
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
        Completed
      </span>
    )
  }

  const exportToCSV = () => {
    const headers = ['Date', 'Check In', 'Check Out', 'Total Hours', 'Status']
    const csvContent = [
      headers.join(','),
      ...filteredAndSortedRecords.map(record => [
        formatShortDate(record.date),
        record.checkIn ? formatTime(record.checkIn) : 'N/A',
        record.checkOut ? formatTime(record.checkOut) : 'N/A',
        record.totalHours ? `${record.totalHours} hours` : 'N/A',
        record.checkIn ? (record.checkOut ? 'Completed' : 'In Progress') : 'Missed'
      ].join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `attendance_${user.name}_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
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
          Attendance History
        </h1>
        <p className="text-lg text-gray-600">
          Track your daily attendance and working hours
        </p>
      </motion.div>

      {/* Statistics Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="grid md:grid-cols-4 gap-6"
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

        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3">
            <Calendar className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">
            {filteredAndSortedRecords.length}
          </h3>
          <p className="text-gray-600">Filtered Records</p>
        </div>
      </motion.div>

      {/* Filters and Search */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="card"
      >
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col md:flex-row gap-4 flex-1">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by date..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-500" />
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="input-field max-w-xs"
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="incomplete">In Progress</option>
                <option value="missed">Missed</option>
              </select>
            </div>
          </div>

          {/* Export Button */}
          <motion.button
            onClick={exportToCSV}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </motion.button>
        </div>

        {/* Sort Options */}
        <div className="flex items-center space-x-4 mt-4 pt-4 border-t border-gray-100">
          <span className="text-sm font-medium text-gray-700">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field max-w-xs"
          >
            <option value="date">Date</option>
            <option value="checkIn">Check In Time</option>
            <option value="checkOut">Check Out Time</option>
            <option value="hours">Total Hours</option>
          </select>
          <button
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium px-3 py-2 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95"
          >
            {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
          </button>
        </div>
      </motion.div>

      {/* Attendance Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="card overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Check In
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Check Out
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Hours
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              <AnimatePresence>
                {filteredAndSortedRecords.length === 0 ? (
                  <motion.tr
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                  >
                    <td colSpan="5" className="px-6 py-12 text-gray-500">
                      No attendance records found
                    </td>
                  </motion.tr>
                ) : (
                  filteredAndSortedRecords.map((record, index) => (
                    <motion.tr
                      key={record.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      className="hover:bg-gray-50 transition-colors duration-150"
                    >
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {formatDate(record.date)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {record.checkIn ? formatTime(record.checkIn) : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {record.checkOut ? formatTime(record.checkOut) : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {record.totalHours ? `${record.totalHours} hours` : 'N/A'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(record)}
                      </td>
                    </motion.tr>
                  ))
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  )
}

export default AttendanceHistory
