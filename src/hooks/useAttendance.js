import { useState, useEffect } from 'react'

const STORAGE_KEY = 'attendance_records'

export function useAttendance(userId) {
  const [attendanceRecords, setAttendanceRecords] = useState([])
  const [todayRecord, setTodayRecord] = useState(null)

  useEffect(() => {
    // Load attendance records from localStorage
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const records = JSON.parse(stored)
      const userRecords = records.filter(record => record.userId === userId)
      setAttendanceRecords(userRecords)
      
      // Find today's record
      const today = new Date().toDateString()
      const todayRec = userRecords.find(record => 
        new Date(record.date).toDateString() === today
      )
      setTodayRecord(todayRec)
    }
  }, [userId])

  const saveRecords = (records) => {
    // Get all records from localStorage
    const allRecords = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    
    // Remove old records for this user
    const otherUserRecords = allRecords.filter(record => record.userId !== userId)
    
    // Add new records for this user
    const updatedRecords = [...otherUserRecords, ...records]
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecords))
    setAttendanceRecords(records)
  }

  const checkIn = () => {
    const now = new Date()
    const today = now.toDateString()
    
    // Check if already checked in today
    if (todayRecord && todayRecord.checkIn) {
      return { success: false, error: 'Already checked in today' }
    }

    const newRecord = {
      id: Date.now(),
      userId,
      date: now.toISOString(),
      checkIn: now.toISOString(),
      checkOut: null,
      totalHours: null
    }

    const updatedRecords = [...attendanceRecords]
    const existingIndex = updatedRecords.findIndex(record => 
      new Date(record.date).toDateString() === today
    )

    if (existingIndex >= 0) {
      updatedRecords[existingIndex] = newRecord
    } else {
      updatedRecords.push(newRecord)
    }

    saveRecords(updatedRecords)
    setTodayRecord(newRecord)
    
    return { success: true }
  }

  const checkOut = () => {
    if (!todayRecord || !todayRecord.checkIn) {
      return { success: false, error: 'Must check in before checking out' }
    }

    if (todayRecord.checkOut) {
      return { success: false, error: 'Already checked out today' }
    }

    const now = new Date()
    const checkInTime = new Date(todayRecord.checkIn)
    const totalHours = ((now - checkInTime) / (1000 * 60 * 60)).toFixed(2)

    const updatedRecord = {
      ...todayRecord,
      checkOut: now.toISOString(),
      totalHours: parseFloat(totalHours)
    }

    const updatedRecords = attendanceRecords.map(record => 
      record.id === todayRecord.id ? updatedRecord : record
    )

    saveRecords(updatedRecords)
    setTodayRecord(updatedRecord)
    
    return { success: true, totalHours }
  }

  const getAttendanceStats = () => {
    const totalDays = attendanceRecords.length
    const totalHours = attendanceRecords.reduce((sum, record) => 
      sum + (record.totalHours || 0), 0
    )
    const averageHours = totalDays > 0 ? (totalHours / totalDays).toFixed(2) : 0

    return { totalDays, totalHours: totalHours.toFixed(2), averageHours }
  }

  return {
    attendanceRecords,
    todayRecord,
    checkIn,
    checkOut,
    getAttendanceStats
  }
}
