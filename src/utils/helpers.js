/**
 * Format date to relative format (e.g., "2 days ago")
 */
export const formatRelativeDate = (date) => {
  const now = new Date()
  const diff = now - new Date(date)
  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
  return 'just now'
}

/**
 * Format date to standard format (e.g., "Nov 13, 2025")
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Truncate string to specified length
 */
export const truncate = (str, length = 30) => {
  if (!str) return ''
  return str.length > length ? `${str.substring(0, length)}...` : str
}

/**
 * Copy text to clipboard
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    console.error('Failed to copy:', err)
    return false
  }
}

/**
 * Validate email format
 */
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * Validate password strength
 */
export const isStrongPassword = (password) => {
  const hasUpperCase = /[A-Z]/.test(password)
  const hasLowerCase = /[a-z]/.test(password)
  const hasNumbers = /\d/.test(password)
  const hasNonprintableChars = /\W/.test(password)
  const isLengthValid = password.length >= 8

  return (
    hasUpperCase &&
    hasLowerCase &&
    hasNumbers &&
    (hasNonprintableChars || password.length >= 10) &&
    isLengthValid
  )
}

/**
 * Get password strength indicator
 */
export const getPasswordStrength = (password) => {
  let strength = 0
  if (/[a-z]/.test(password)) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/\d/.test(password)) strength++
  if (/\W/.test(password)) strength++
  if (password.length >= 12) strength++

  if (strength <= 1) return { level: 'weak', color: 'error' }
  if (strength <= 3) return { level: 'medium', color: 'warning' }
  return { level: 'strong', color: 'success' }
}

/**
 * Get status badge color
 */
export const getStatusColor = (status) => {
  const colors = {
    CREATING: 'warning',
    RUNNING: 'success',
    SUSPENDED: 'text-secondary',
    DELETED: 'error',
  }
  return colors[status] || 'text-secondary'
}

/**
 * Get status badge icon
 */
export const getStatusIcon = (status) => {
  const icons = {
    CREATING: 'Clock',
    RUNNING: 'CheckCircle2',
    SUSPENDED: 'PauseCircle',
    DELETED: 'XCircle',
  }
  return icons[status] || 'Circle'
}
