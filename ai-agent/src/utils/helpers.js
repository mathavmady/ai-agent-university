import { DOMAIN_COLORS, DOMAIN_ICONS } from './constants'

export const getDomainConfig = (domain) => {
  return DOMAIN_COLORS[domain?.toLowerCase()] || DOMAIN_COLORS.default
}

export const getDomainIcon = (domain) => {
  return DOMAIN_ICONS[domain?.toLowerCase()] || DOMAIN_ICONS.default
}

export const formatTimestamp = (ts) => {
  if (!ts) return ''
  const d = new Date(ts)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export const formatDate = (ts) => {
  if (!ts) return ''
  const d = new Date(ts)
  return d.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })
}

export const truncate = (str, n = 80) =>
  str?.length > n ? str.slice(0, n) + '…' : str

export const generateId = () => Math.random().toString(36).slice(2, 10)
