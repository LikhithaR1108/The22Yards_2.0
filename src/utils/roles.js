export function getRoleTag(role) {
  const value = role.toLowerCase()
  if (value.includes('keeper')) return 'WK'
  if (value.includes('all-rounder')) return 'AR'
  if (value.includes('spin')) return 'SPIN'
  if (value.includes('bowler')) return 'BOWL'
  if (value.includes('opener') || value.includes('bat')) return 'BAT'
  return 'PLAYER'
}

