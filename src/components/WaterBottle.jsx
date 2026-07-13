export function WaterBottle({ progress, intakeMl, goalMl, goalReached, streak }) {
  const fillHeight = Math.min(progress, 100)
  const glasses = Math.floor(intakeMl / 250)
  const remainingMl = Math.max(0, goalMl - intakeMl)

  return (
    <div className="bottle-card">
      <div className="bottle-visual" aria-hidden="true">
        <div className="bottle-outline">
          <div className="bottle-cap" />
          <div className="bottle-body">
            <div
              className={`bottle-fill ${goalReached ? 'bottle-fill--complete' : ''}`}
              style={{ height: `${fillHeight}%` }}
            >
              <div className="bottle-wave" />
            </div>
            <div className="bottle-shine" />
          </div>
        </div>
      </div>

      <div className="bottle-stats">
        <p className="bottle-amount">
          <span className="bottle-amount__value">{intakeMl}</span>
          <span className="bottle-amount__unit">ml</span>
        </p>
        <p className="bottle-sub">
          {goalReached
            ? '🎉 Daily goal reached!'
            : `${remainingMl} ml to go · ${glasses} glass${glasses !== 1 ? 'es' : ''}`}
        </p>
        <p className="streak-counter" aria-label={`${streak} day streak`}>
          <span className="streak-counter__icon" aria-hidden="true">🔥</span>
          <span className="streak-counter__value">{streak}</span>
          <span className="streak-counter__label">day{streak !== 1 ? 's' : ''} streak</span>
        </p>
        <div className="progress-bar" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="progress-bar__fill" style={{ width: `${fillHeight}%` }} />
        </div>
        <p className="bottle-goal">Goal: {goalMl} ml</p>
      </div>
    </div>
  )
}
