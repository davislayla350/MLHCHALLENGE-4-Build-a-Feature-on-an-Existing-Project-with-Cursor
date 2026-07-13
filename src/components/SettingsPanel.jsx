export function SettingsPanel({
  dailyGoalMl,
  reminderIntervalMin,
  remindersEnabled,
  permission,
  onGoalChange,
  onIntervalChange,
  onRemindersToggle,
  onRequestPermission,
  onTestReminder,
  onResetToday,
}) {
  const notificationsBlocked = permission === 'denied'
  const notificationsUnsupported = permission === 'unsupported'

  return (
    <section className="settings-section">
      <h2 className="section-title">Settings</h2>

      <div className="setting-row">
        <label htmlFor="daily-goal">Daily goal (ml)</label>
        <input
          id="daily-goal"
          type="number"
          min="250"
          max="10000"
          step="250"
          value={dailyGoalMl}
          onChange={(e) => onGoalChange(parseInt(e.target.value, 10) || 2000)}
          className="setting-input"
        />
      </div>

      <div className="setting-row">
        <label htmlFor="reminder-interval">Reminder every (minutes)</label>
        <select
          id="reminder-interval"
          value={reminderIntervalMin}
          onChange={(e) => onIntervalChange(parseInt(e.target.value, 10))}
          className="setting-input"
        >
          <option value={30}>30 minutes</option>
          <option value={45}>45 minutes</option>
          <option value={60}>1 hour</option>
          <option value={90}>1.5 hours</option>
          <option value={120}>2 hours</option>
        </select>
      </div>

      <div className="setting-row setting-row--toggle">
        <div>
          <span className="setting-label">Reminders</span>
          <p className="setting-hint">
            {remindersEnabled
              ? `Next reminder in ~${reminderIntervalMin} min`
              : 'Reminders are paused'}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={remindersEnabled}
          className={`toggle ${remindersEnabled ? 'toggle--on' : ''}`}
          onClick={() => onRemindersToggle(!remindersEnabled)}
        >
          <span className="toggle__knob" />
        </button>
      </div>

      {!notificationsUnsupported && permission !== 'granted' && (
        <div className="notice notice--info">
          <p>
            {notificationsBlocked
              ? 'Notifications are blocked. Enable them in your browser settings to get reminders.'
              : 'Enable browser notifications to get reminded even when this tab is in the background.'}
          </p>
          {!notificationsBlocked && (
            <button type="button" className="btn btn--secondary" onClick={onRequestPermission}>
              Enable notifications
            </button>
          )}
        </div>
      )}

      <div className="settings-actions">
        <button type="button" className="btn btn--secondary" onClick={onTestReminder}>
          Test reminder
        </button>
        <button type="button" className="btn btn--danger" onClick={onResetToday}>
          Reset today
        </button>
      </div>
    </section>
  )
}
