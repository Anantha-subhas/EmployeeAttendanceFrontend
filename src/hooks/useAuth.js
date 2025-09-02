import { useState, useEffect } from 'react'

// Sample employee data - in a real app, this would come from an API
const EMPLOYEES = [
  { id: 1, username: 'john.doe', password: 'password123', name: 'John Doe' },
  { id: 2, username: 'jane.smith', password: 'password123', name: 'Jane Smith' },
  { id: 3, username: 'mike.johnson', password: 'password123', name: 'Mike Johnson' },
]

export function useAuth() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Check if user is logged in on app start
    const storedUser = localStorage.getItem('attendance_user')
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
  }, [])

  const login = (username, password) => {
    console.log('Login attempt:', { username, password })
    console.log('Available employees:', EMPLOYEES)
    
    const employee = EMPLOYEES.find(
      emp => emp.username === username && emp.password === password
    )
    
    console.log('Found employee:', employee)
    
    if (employee) {
      const userData = { id: employee.id, name: employee.name, username: employee.username }
      setUser(userData)
      localStorage.setItem('attendance_user', JSON.stringify(userData))
      return { success: true }
    } else {
      return { success: false, error: 'Invalid username or password' }
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('attendance_user')
  }

  return { user, login, logout }
}
