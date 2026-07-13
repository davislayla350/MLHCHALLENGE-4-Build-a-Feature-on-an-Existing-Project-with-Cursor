import { useState } from 'react'

const PRESETS = [
  { label: 'Small sip', amount: 125, icon: '💧' },
  { label: 'Glass', amount: 250, icon: '🥛' },
  { label: 'Bottle', amount: 500, icon: '🍶' },
  { label: 'Large', amount: 750, icon: '🫗' },
]

export function IntakeButtons({ onAdd, onUndo, canUndo, disabled }) {
  const [customAmount, setCustomAmount] = useState('')

  const handleCustom = (e) => {
    e.preventDefault()
    const amount = parseInt(customAmount, 10)
    if (amount > 0) {
      onAdd(amount)
      setCustomAmount('')
    }
  }

  return (
    <section className="intake-section">
      <h2 className="section-title">Log water</h2>
      <div className="preset-grid">
        {PRESETS.map(({ label, amount, icon }) => (
          <button
            key={amount}
            type="button"
            className="preset-btn"
            onClick={() => onAdd(amount)}
            disabled={disabled}
          >
            <span className="preset-btn__icon">{icon}</span>
            <span className="preset-btn__label">{label}</span>
            <span className="preset-btn__amount">{amount} ml</span>
          </button>
        ))}
      </div>

      <form className="custom-form" onSubmit={handleCustom}>
        <input
          type="number"
          min="1"
          max="2000"
          placeholder="Custom ml"
          value={customAmount}
          onChange={(e) => setCustomAmount(e.target.value)}
          className="custom-input"
          aria-label="Custom amount in milliliters"
        />
        <button type="submit" className="btn btn--primary" disabled={!customAmount}>
          Add
        </button>
      </form>

      {canUndo && (
        <button type="button" className="btn btn--ghost undo-btn" onClick={onUndo}>
          Undo last entry
        </button>
      )}
    </section>
  )
}
