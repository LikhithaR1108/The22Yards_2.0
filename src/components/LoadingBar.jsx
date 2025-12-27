// Simple top loading bar that appears during data fetching
// Provides visual feedback that content is loading
function LoadingBar({ isLoading }) {
  if (!isLoading) return null

  return (
    <div className="global-loading-bar">
      <div className="global-loading-bar-progress" />
    </div>
  )
}

export default LoadingBar

