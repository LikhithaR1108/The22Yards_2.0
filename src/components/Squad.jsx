import { useEffect, useMemo, useState } from 'react'
import { getRoleTag } from '../utils/roles'
import { fetchSquad } from '../services/api'
import LoadingBar from './LoadingBar'

const roleFilters = ['ALL', 'BAT', 'BOWL', 'AR', 'WK', 'SPIN']
const sortOptions = [
  { value: 'name', label: 'A–Z' },
  { value: 'role', label: 'Role' },
  { value: 'country', label: 'Country' },
]

function applyFilters(players, searchTerm, roleFilter) {
  return players.filter((player) => {
    const matchesName = player.name.toLowerCase().includes(searchTerm)
    const tag = getRoleTag(player.role)
    const matchesRole = roleFilter === 'ALL' ? true : tag === roleFilter
    return matchesName && matchesRole
  })
}

function applySort(players, sortBy) {
  const sorted = [...players]
  if (sortBy === 'role') {
    sorted.sort((a, b) => {
      const aTag = getRoleTag(a.role)
      const bTag = getRoleTag(b.role)
      if (aTag === bTag) return a.name.localeCompare(b.name)
      return aTag.localeCompare(bTag)
    })
  } else if (sortBy === 'country') {
    sorted.sort((a, b) => {
      if (a.country === b.country) return a.name.localeCompare(b.name)
      return a.country.localeCompare(b.country)
    })
  } else {
    sorted.sort((a, b) => a.name.localeCompare(b.name))
  }
  return sorted
}

function Squad({ onSelectPlayer }) {
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState('ALL')
  const [sortBy, setSortBy] = useState('name')
  const [state, setState] = useState({
    status: 'idle',
    data: [],
    errorMessage: '',
  })

  useEffect(() => {
    let active = true
    const load = async () => {
      setState((prev) => ({ ...prev, status: 'loading', errorMessage: '' }))
      try {
        const result = await fetchSquad()
        if (!active) return
        setState({ status: 'success', data: result, errorMessage: '' })
      } catch (err) {
        if (!active) return
        setState({
          status: 'error',
          data: [],
          errorMessage: err?.message || 'Temporary network issue. Try again.',
        })
      }
    }
    load()
    return () => {
      active = false
    }
  }, [])

  const retry = () => {
    setState((prev) => ({ ...prev, status: 'idle', errorMessage: '' }))
    let active = true
    const load = async () => {
      setState((prev) => ({ ...prev, status: 'loading', errorMessage: '' }))
      try {
        const result = await fetchSquad()
        if (!active) return
        setState({ status: 'success', data: result, errorMessage: '' })
      } catch (err) {
        if (!active) return
        setState({
          status: 'error',
          data: [],
          errorMessage: err?.message || 'Temporary network issue. Try again.',
        })
      }
    }
    load()
  }

  const { status, data, errorMessage } = state
  const isLoading = status === 'loading'
  const isError = status === 'error'

  const visiblePlayers = useMemo(() => {
    const term = search.trim().toLowerCase()
    const filtered = applyFilters(data, term, roleFilter)
    return applySort(filtered, sortBy)
  }, [data, search, roleFilter, sortBy])

  return (
    <>
      <LoadingBar isLoading={isLoading} />
      <section className="panel">
        <div className="panel-header">
          <h2 className="section-title">Squad</h2>
          <span className="badge squad">Players</span>
        </div>

      <div className="squad-controls">
        <input
          className="search-input"
          placeholder="Search players…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search players"
        />

        <div className="chips">
          {roleFilters.map((role) => (
            <button
              key={role}
              type="button"
              className={
                role === roleFilter ? 'chip-filter active' : 'chip-filter'
              }
              onClick={() => setRoleFilter(role)}
            >
              {role}
            </button>
          ))}
        </div>

        <label className="sort-control">
          <span>Sort:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort players"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {isLoading && (
        <div className="card-list players">
          {Array.from({ length: 6 }).map((_, idx) => (
            <div key={idx} className="player-card skeleton">
              <div className="skeleton-line wide" />
              <div className="skeleton-line mid" />
              <div className="skeleton-line short" />
            </div>
          ))}
        </div>
      )}

      {isError && (
        <div className="error-panel">
          <p>{errorMessage || 'Temporary network issue. Try again.'}</p>
          <button
            type="button"
            className="retry-button"
            onClick={retry}
            disabled={isLoading}
          >
            {isLoading ? 'Retrying...' : 'Retry'}
          </button>
        </div>
      )}

      {!isLoading && !isError && visiblePlayers.length === 0 ? (
        <div className="empty-state">
          <p>No players found.</p>
          <span>Try clearing filters.</span>
        </div>
      ) : (
        !isLoading &&
        !isError && (
          <div className="card-list players">
            {visiblePlayers.map((player) => (
              <article
                key={player.id}
                className="player-card clickable"
                onClick={() => onSelectPlayer(player.id)}
              >
                <div className="player-top">
                  <p className="player-name">{player.name}</p>
                  <span className={`chip ${getRoleTag(player.role).toLowerCase()}`}>
                    {getRoleTag(player.role)}
                  </span>
                </div>
                <p className="player-role">{player.role}</p>
                <p className="player-country">{player.country}</p>
              </article>
            ))}
          </div>
        )
      )}
      </section>
    </>
  )
}

export default Squad

