import { format, formatDistanceToNow } from 'date-fns'

export const formatCurrency = (amount, currency = 'BDT') => {
  const num = parseFloat(amount || 0)
  return `৳${num.toLocaleString('en-BD', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
}

export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return format(new Date(dateStr), 'dd MMM yyyy')
}

export const formatDateTime = (dateStr) => {
  if (!dateStr) return '—'
  return format(new Date(dateStr), 'dd MMM yyyy, hh:mm a')
}

export const formatRelative = (dateStr) => {
  if (!dateStr) return '—'
  return formatDistanceToNow(new Date(dateStr), { addSuffix: true })
}

export const formatPhone = (phone) => {
  if (!phone) return '—'
  return phone.replace(/(\d{5})(\d{6})/, '$1-$2')
}

export const truncate = (str, n = 40) => {
  if (!str) return ''
  return str.length > n ? str.slice(0, n) + '…' : str
}