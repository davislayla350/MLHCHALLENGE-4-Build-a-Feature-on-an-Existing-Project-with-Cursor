function formatTime(iso) {
  return new Date(iso).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
}

export function HistoryList({ entries }) {
  if (!entries.length) {
    return (
      <section className="history-section">
        <h2 className="section-title">Today&apos;s log</h2>
        <p className="empty-state">No water logged yet. Take your first sip!</p>
      </section>
    )
  }

  const reversed = [...entries].reverse()

  return (
    <section className="history-section">
      <h2 className="section-title">Today&apos;s log</h2>
      <ul className="history-list">
        {reversed.map((entry, i) => (
          <li key={`${entry.time}-${i}`} className="history-item">
            <span className="history-item__icon">💧</span>
            <span className="history-item__amount">+{entry.amountMl} ml</span>
            <span className="history-item__time">{formatTime(entry.time)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
