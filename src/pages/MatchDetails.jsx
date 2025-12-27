import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import BackButton from '../components/BackButton'
import Header from '../components/Header'
import LoadingBar from '../components/LoadingBar'
import { fetchMatchById } from '../services/api'
import {
  formatDateFallback,
  formatVenueFallback,
  formatOversFallback,
  formatOversDisplay,
} from '../utils/formatters'

function MatchDetails() {
  const { id } = useParams()
  const [state, setState] = useState({
    status: 'idle',
    data: null,
    errorMessage: '',
  })
  const [selectedInnings, setSelectedInnings] = useState(0)

  useEffect(() => {
    let active = true
    const load = async () => {
      setState((prev) => ({ ...prev, status: 'loading', errorMessage: '' }))
      try {
        const result = await fetchMatchById(id)
        if (!active) return
        setState({ status: 'success', data: result, errorMessage: '' })
        setSelectedInnings(0) // reset to first innings on new load
      } catch (err) {
        if (!active) return
        setState({
          status: 'error',
          data: null,
          errorMessage: err?.message || 'Temporary network issue. Try again.',
        })
      }
    }
    load()
    return () => {
      active = false
    }
  }, [id])

  const retry = () => {
    setState((prev) => ({ ...prev, status: 'idle', errorMessage: '' }))
    let active = true
    const load = async () => {
      setState((prev) => ({ ...prev, status: 'loading', errorMessage: '' }))
      try {
        const result = await fetchMatchById(id)
        if (!active) return
        setState({ status: 'success', data: result, errorMessage: '' })
        setSelectedInnings(0)
      } catch (err) {
        if (!active) return
        setState({
          status: 'error',
          data: null,
          errorMessage: err?.message || 'Temporary network issue. Try again.',
        })
      }
    }
    load()
  }

  const { status, data, errorMessage } = state
  const isLoading = status === 'loading'
  const isError = status === 'error'
  const isSuccess = status === 'success' && data
  const errorText = errorMessage || 'Temporary network issue. Try again.'

  const statusClass =
    data?.status === 'Live' ? 'badge live pulse' : 'badge recent'

  const metaVenue = formatVenueFallback(data?.venue)
  const metaDate = formatDateFallback(data?.date)
  const metaOvers = formatOversFallback(data?.overs)
  const innings = data?.innings || []
  const timeline = data?.timeline || []
  const hasInnings = innings.length > 0
  const currentInnings = innings[selectedInnings] || null

  return (
    <div className="app">
      <LoadingBar isLoading={isLoading} />
      <Header />
      <main className="content">
        <BackButton />

        {isLoading && (
          <>
            <section className="panel detail-hero skeleton">
              <div className="skeleton-line wide" />
              <div className="skeleton-line mid" />
              <div className="meta-row">
                <div className="skeleton-line short" />
                <div className="skeleton-line short" />
                <div className="skeleton-line short" />
              </div>
            </section>
            <div className="panel-grid">
              <section className="panel detail-card skeleton">
                <div className="skeleton-line wide" />
                <div className="skeleton-line mid" />
              </section>
              <section className="panel detail-card skeleton">
                <div className="skeleton-line wide" />
                <div className="skeleton-line mid" />
              </section>
            </div>
          </>
        )}

        {isError && (
          <section className="panel detail-card">
            <div className="error-panel">
              <p>{errorText}</p>
              <button
                type="button"
                className="retry-button"
                onClick={retry}
                disabled={isLoading}
              >
                {isLoading ? 'Retrying...' : 'Retry'}
              </button>
            </div>
          </section>
        )}

        {isSuccess && (
          <>
            <section className="panel detail-hero">
              <div className="detail-hero-header">
                <h2 className="detail-title">
                  {data.team1} vs {data.team2}
                </h2>
                <span className={statusClass}>{data.status}</span>
              </div>
              <p className="detail-score-big">{data.score}</p>
              <div className="meta-row">
                <span className="meta-pill">{metaVenue}</span>
                <span className="meta-pill">{metaDate}</span>
                <span className="meta-pill">Overs: {metaOvers}</span>
              </div>
            </section>

            <div className="panel-grid">
              <section className="panel detail-card">
                <div className="panel-header">
                  <h3 className="section-title">Quick Summary</h3>
                </div>
                <p className="detail-venue">{data.score}</p>
                <p className="detail-country">Status: {data.status}</p>
              </section>

              <section className="panel detail-card">
                <div className="panel-header">
                  <h3 className="section-title">What&apos;s next?</h3>
                </div>
                <p className="detail-country">
                  More match insights will appear here soon.
                </p>
              </section>
            </div>

            <section className="panel">
              <div className="panel-header">
                <h3 className="section-title">Innings</h3>
              </div>
              {!hasInnings ? (
                <div className="empty-state">
                  <p>Scorecard not available yet.</p>
                  <span>Innings details will appear once provided.</span>
                </div>
              ) : (
                <>
                  <div className="innings-switch">
                    {innings.map((inn, idx) => (
                      <button
                        key={inn.name}
                        type="button"
                        className={
                          idx === selectedInnings
                            ? 'chip-filter active'
                            : 'chip-filter'
                        }
                        onClick={() => setSelectedInnings(idx)}
                      >
                        {inn.name}
                      </button>
                    ))}
                  </div>

                  {currentInnings && (
                    <>
                      <div className="meta-row top-gap">
                        <span className="meta-pill">
                          Runs: {currentInnings.runs ?? '–'}
                        </span>
                        <span className="meta-pill">
                          Wickets: {currentInnings.wickets ?? '–'}
                        </span>
                        <span className="meta-pill">
                          Overs: {formatOversDisplay(currentInnings.overs)}
                        </span>
                      </div>

                      <div className="table-wrap">
                        <table className="score-table">
                          <thead>
                            <tr>
                              <th>Batter</th>
                              <th>R</th>
                              <th>B</th>
                              <th>4s</th>
                              <th>6s</th>
                              <th>SR</th>
                              <th>Dismissal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(currentInnings.batting || []).map((batter) => (
                              <tr key={batter.name}>
                                <td>{batter.name}</td>
                                <td>{batter.runs ?? '–'}</td>
                                <td>{batter.balls ?? '–'}</td>
                                <td>{batter.fours ?? '–'}</td>
                                <td>{batter.sixes ?? '–'}</td>
                                <td>{batter.sr ?? '–'}</td>
                                <td>{batter.out || 'not out'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="table-wrap">
                        <table className="score-table">
                          <thead>
                            <tr>
                              <th>Bowler</th>
                              <th>O</th>
                              <th>R</th>
                              <th>W</th>
                              <th>Econ</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(currentInnings.bowling || []).map((bowler) => (
                              <tr key={bowler.name}>
                                <td>{bowler.name}</td>
                                <td>{formatOversDisplay(bowler.overs)}</td>
                                <td>{bowler.runs ?? '–'}</td>
                                <td>{bowler.wickets ?? '–'}</td>
                                <td>{bowler.econ ?? '–'}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                </>
              )}
            </section>

            <section className="panel">
              <div className="panel-header">
                <h3 className="section-title">Match Timeline</h3>
              </div>
              {timeline.length === 0 ? (
                <div className="empty-state">
                  <p>No timeline yet.</p>
                  <span>Key events will appear here.</span>
                </div>
              ) : (
                <ul className="timeline-list">
                  {timeline.map((item, idx) => (
                    <li key={`${item.over}-${idx}`} className="timeline-item">
                      <span className="meta-pill">{item.over || '–'}</span>
                      <p>{item.text || 'Event'}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  )
}

export default MatchDetails

