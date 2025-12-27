import { useParams } from 'react-router-dom'
import squad from '../constants/squad'
import BackButton from '../components/BackButton'
import Header from '../components/Header'
import { getRoleTag } from '../utils/roles'

function PlayerDetails() {
  const { id } = useParams()
  const player = squad.find((item) => String(item.id) === String(id))

  return (
    <div className="app">
      <Header />
      <main className="content">
        <section className="panel detail-card">
          {player ? (
            <>
              <div className="panel-header">
                <h2 className="section-title">Player Details</h2>
                <span className={`chip ${getRoleTag(player.role).toLowerCase()}`}>
                  {getRoleTag(player.role)}
                </span>
              </div>
              <div className="detail-body">
                <p className="detail-title">{player.name}</p>
                <p className="detail-role">{player.role}</p>
                <p className="detail-country">{player.country}</p>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <p>Not found</p>
              <span>This player id does not exist.</span>
            </div>
          )}
          <BackButton />
        </section>
      </main>
    </div>
  )
}

export default PlayerDetails

