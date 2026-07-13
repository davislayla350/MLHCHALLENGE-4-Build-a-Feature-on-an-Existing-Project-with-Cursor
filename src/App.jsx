import { useWaterTracker } from './hooks/useWaterTracker'
import { useReminders } from './hooks/useReminders'
import { WaterBottle } from './components/WaterBottle'
import { IntakeButtons } from './components/IntakeButtons'
import { SettingsPanel } from './components/SettingsPanel'
import { HistoryList } from './components/HistoryList'
import './App.css'

function App() {
  const tracker = useWaterTracker()

  const { permission, requestPermission, fireReminder } = useReminders({
    enabled: tracker.remindersEnabled,
    intervalMin: tracker.reminderIntervalMin,
    onRemind: () => {},
  })

  const handleRequestPermission = async () => {
    await requestPermission()
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header__brand">
          <span className="header__logo" aria-hidden="true">💧</span>
          <div>
            <h1 className="header__title">HydroTrack</h1>
            <p className="header__tagline">Stay hydrated, stay healthy</p>
          </div>
        </div>
        {tracker.goalReached && (
          <span className="header__badge">Goal reached!</span>
        )}
      </header>

      <main className="main">
        <WaterBottle
          progress={tracker.progress}
          intakeMl={tracker.intakeMl}
          goalMl={tracker.dailyGoalMl}
          goalReached={tracker.goalReached}
          streak={tracker.streak}
        />

        <IntakeButtons
          onAdd={tracker.addWater}
          onUndo={tracker.undoLast}
          canUndo={tracker.entries.length > 0}
        />

        <HistoryList entries={tracker.entries} />

        <SettingsPanel
          dailyGoalMl={tracker.dailyGoalMl}
          reminderIntervalMin={tracker.reminderIntervalMin}
          remindersEnabled={tracker.remindersEnabled}
          permission={permission}
          onGoalChange={tracker.setDailyGoal}
          onIntervalChange={tracker.setReminderInterval}
          onRemindersToggle={tracker.setRemindersEnabled}
          onRequestPermission={handleRequestPermission}
          onTestReminder={fireReminder}
          onResetToday={tracker.resetToday}
        />
      </main>

      <footer className="footer">
        <p>Data saved locally in your browser. No account needed.</p>
      </footer>
    </div>
  )
}

export default App
