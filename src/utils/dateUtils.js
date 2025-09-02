export const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export const formatTime = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  })
}

export const formatShortDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export const getTodayString = () => {
  return new Date().toDateString()
}

export const isToday = (dateString) => {
  return new Date(dateString).toDateString() === getTodayString()
}

export const calculateHours = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0
  
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  const diffMs = end - start
  const diffHours = diffMs / (1000 * 60 * 60)
  
  return Math.max(0, diffHours).toFixed(2)
}
