import { useEffect, useState } from 'react'
import { fetchRecentMatches } from '../services/api'
import LoadingBar from './LoadingBar'

function RecentMatches({ onSelectMatch }) {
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
        const result = await fetchRecentMatches()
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
        const result = await fetchRecentMatches()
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

  return (
    <>
      <LoadingBar isLoading={isLoading} />
      <section className="panel">
        <div className="panel-header">
          <h2 className="section-title">Recent Matches</h2>
          <span className="badge recent">Recent</span>
        </div>

      {isLoading && (
        <div className="card-list">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="match-card skeleton">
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

      {!isLoading && !isError && data.length === 0 && (
        <div className="empty-state">
          <p>No recent matches available</p>
          <span>Please check back later.</span>
        </div>
      )}

      {!isLoading && !isError && data.length > 0 && (
        <div className="card-list">
          {data.map((match) => (
            <article
              key={match.id}
              className="match-card clickable"
              onClick={() => onSelectMatch(match.id)}
            >
              <p className="match-teams">
                {match.team1} vs {match.team2}
              </p>
              <p className="match-score">{match.score}</p>
              <div className="match-meta">
                <span className="match-venue">{match.venue}</span>
                <span className="badge subtle">Finished</span>
              </div>
            </article>
          ))}
        </div>
      )}
      </section>
    </>
  )
}

export default RecentMatches

