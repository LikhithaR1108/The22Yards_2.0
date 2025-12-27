import matches from '../constants/matches'
import squad from '../constants/squad'
import {
  DEFAULT_DELAY_MS,
  DELAY_RANGE_MS,
  ERROR_RATE,
  ERROR_GENERIC,
} from '../constants/appConfig'
import { formatDateFallback } from '../utils/formatters'

let forceError = false

// Prebuilt richer match details; fallback is generated from base match if missing
const detailedMatches = {
  1: {
    status: 'Live',
    teams: { home: 'Mumbai Mavericks', away: 'Chennai Chargers' },
    venue: 'Wankhede Stadium, Mumbai',
    date: 'May 12, 2025',
    score: { summaryText: '142/3 (16.2 ov)' },
    innings: [
      {
        name: 'Mumbai Mavericks Innings',
        runs: 142,
        wickets: 3,
        overs: '16.2',
        batting: [
          { name: 'R. Sharma', runs: 54, balls: 32, fours: 6, sixes: 2, sr: 168.7, out: 'c & b' },
          { name: 'S. Gill', runs: 41, balls: 29, fours: 4, sixes: 1, sr: 141.3, out: 'not out' },
        ],
        bowling: [
          { name: 'J. Bumrah', overs: '3.2', runs: 24, wickets: 2, econ: 7.2 },
          { name: 'R. Khan', overs: '4.0', runs: 28, wickets: 1, econ: 7.0 },
        ],
      },
      {
        name: 'Chennai Chargers Innings',
        runs: 120,
        wickets: 6,
        overs: '15.0',
        batting: [
          { name: 'M. Dhoni', runs: 28, balls: 18, fours: 2, sixes: 1, sr: 155.5, out: 'lbw' },
        ],
        bowling: [
          { name: 'R. Jadeja', overs: '4.0', runs: 22, wickets: 2, econ: 5.5 },
        ],
      },
    ],
    timeline: [
      { over: '2.0', text: 'Powerplay start: 18/0' },
      { over: '6.0', text: 'Powerplay end: 52/1' },
      { over: '10.3', text: 'WICKET: R. Sharma c&b' },
      { over: '15.0', text: 'Strategic Timeout' },
    ],
  },
  2: {
    status: 'Live',
    teams: { home: 'Bengaluru Blazers', away: 'Delhi Capitals' },
    venue: 'M. Chinnaswamy Stadium, Bengaluru',
    date: 'May 13, 2025',
    score: { summaryText: '98/1 (11.4 ov)' },
    innings: [],
    timeline: [],
  },
  3: {
    status: 'Finished',
    teams: { home: 'Kolkata Knights', away: 'Punjab Panthers' },
    venue: 'Eden Gardens, Kolkata',
    date: 'May 11, 2025',
    score: { summaryText: 'Kolkata won by 17 runs' },
    innings: [],
    timeline: [],
  },
  4: {
    status: 'Finished',
    teams: { home: 'Hyderabad Suns', away: 'Rajasthan Royals' },
    venue: 'Rajiv Gandhi Stadium, Hyderabad',
    date: 'May 10, 2025',
    score: { summaryText: 'Rajasthan won by 4 wickets' },
    innings: [],
    timeline: [],
  },
  5: {
    status: 'Live',
    teams: { home: 'Lucknow Legends', away: 'Gujarat Giants' },
    venue: 'Ekana Stadium, Lucknow',
    date: 'May 14, 2025',
    score: { summaryText: '75/0 (9.0 ov)' },
    innings: [],
    timeline: [],
  },
}

function waitRandomDelay() {
  const delay = DEFAULT_DELAY_MS + Math.random() * DELAY_RANGE_MS
  return new Promise((resolve) => setTimeout(resolve, delay))
}

function maybeThrow() {
  const shouldThrow = forceError || Math.random() < ERROR_RATE
  if (shouldThrow) {
    throw new Error(ERROR_GENERIC)
  }
}

async function fetchLiveMatches() {
  await waitRandomDelay()
  maybeThrow()
  return matches.filter((m) => m.status === 'Live')
}

async function fetchRecentMatches() {
  await waitRandomDelay()
  maybeThrow()
  return matches.filter((m) => m.status === 'Recent')
}

async function fetchMatchById(id) {
  await waitRandomDelay()
  maybeThrow()
  const match = matches.find((m) => String(m.id) === String(id))
  if (!match) {
    throw new Error('Match not found')
  }
  const detailed = detailedMatches[match.id]
  if (detailed) {
    return {
      id: match.id,
      status: detailed.status || match.status,
      teams: detailed.teams || { home: match.team1, away: match.team2 },
      venue: detailed.venue || match.venue,
      date: formatDateFallback(detailed.date),
      score: detailed.score || { summaryText: match.score },
      innings: detailed.innings || [],
      timeline: detailed.timeline || [],
    }
  }

  // Fallback keeps the app working even without detailed innings
  return {
    id: match.id,
    status: match.status,
    teams: { home: match.team1, away: match.team2 },
    venue: match.venue,
    date: formatDateFallback(),
    score: { summaryText: match.score },
    innings: [],
    timeline: [],
  }
}

async function fetchSquad() {
  await waitRandomDelay()
  maybeThrow()
  return squad
}

export function setMockErrorMode(value) {
  forceError = Boolean(value)
}

export { fetchLiveMatches, fetchRecentMatches, fetchSquad, fetchMatchById }

