export default function Dashboard({
  completedTasks,
  streak,
  todaysFocus
}){
  return(
    <>
      <h2>Focus Stats</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Today's Focus</h3>
            <p>{todaysFocus} mins</p>
          </div>
          <div className="stat-card">
            <h3>Tasks Completed</h3>
            <p>{completedTasks}</p>
          </div>
          <div className="stat-card">
            <h3>Longest Streak</h3>
            <p>{streak}</p>
          </div>
        </div>
    </>
  )
}