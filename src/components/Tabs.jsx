function Tabs({ tabs, activeTab, onTabChange }) {
  return (
    <nav className="tabs" aria-label="Match sections">
      {tabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onTabChange(tab)}
          className={tab === activeTab ? 'tab active' : 'tab'}
          aria-pressed={tab === activeTab}
        >
          {tab}
        </button>
      ))}
    </nav>
  )
}

export default Tabs