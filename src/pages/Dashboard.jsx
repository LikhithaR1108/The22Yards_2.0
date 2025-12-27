import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Header from '../components/Header'
import Tabs from '../components/Tabs'
import LiveMatches from '../components/LiveMatches'
import RecentMatches from '../components/RecentMatches'
import Squad from '../components/Squad'
const tabLabels = ['Live Matches', 'Recent Matches', 'Squad']

function Dashboard() {
  const [activeTab, setActiveTab] = useState(tabLabels[0])
  const navigate = useNavigate()

  const handleMatchClick = (id) => {
    navigate(`/match/${id}`)
  }

  const handlePlayerClick = (id) => {
    navigate(`/player/${id}`)
  }

  return (
    <div className="app">
      <Header />
      <Tabs
        tabs={tabLabels}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <main className="content">
        {activeTab === 'Live Matches' && (
          <LiveMatches onSelectMatch={handleMatchClick} />
        )}
        {activeTab === 'Recent Matches' && (
          <RecentMatches onSelectMatch={handleMatchClick} />
        )}
        {activeTab === 'Squad' && (
          <Squad onSelectPlayer={handlePlayerClick} />
        )}
      </main>
    </div>
  )
}

export default Dashboard

