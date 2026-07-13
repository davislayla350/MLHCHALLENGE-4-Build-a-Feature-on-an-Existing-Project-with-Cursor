import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'hydrotrack-data'

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function defaultState() {
  return {
    dailyGoalMl: 2000,
    reminderIntervalMin: 60,
    remindersEnabled: true,
    days: {},
  }
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    const parsed = { ...defaultState(), ...JSON.parse(raw) }
    parsed.days = migrateDays(parsed.days, parsed.dailyGoalMl)
    return parsed
  } catch {
    return defaultState()
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

const DEFAULT_GOAL_ML = 2000

function migrateDay(day, fallbackGoalMl = DEFAULT_GOAL_ML) {
  return {
    intakeMl: 0,
    entries: [],
    ...day,
    goalMl: day.goalMl ?? fallbackGoalMl,
  }
}

function migrateDays(days, fallbackGoalMl = DEFAULT_GOAL_ML) {
  return Object.fromEntries(
    Object.entries(days).map(([key, day]) => [key, migrateDay(day, fallbackGoalMl)]),
  )
}

function ensureToday(state) {
  const key = todayKey()
  if (!state.days[key]) {
    state.days[key] = { intakeMl: 0, entries: [], goalMl: state.dailyGoalMl }
  } else if (state.days[key].goalMl == null) {
    state.days[key] = { ...state.days[key], goalMl: state.dailyGoalMl }
  }
  return state
}

function offsetDateKey(dateKey, offsetDays) {
  const date = new Date(`${dateKey}T12:00:00Z`)
  date.setUTCDate(date.getUTCDate() + offsetDays)
  return date.toISOString().slice(0, 10)
}

function dayMetGoal(days, dateKey) {
  const day = days[dateKey]
  if (!day) return false
  const goalMl = day.goalMl ?? DEFAULT_GOAL_ML
  return day.intakeMl >= goalMl
}

/** Count consecutive days (ending today or yesterday) where intake met that day's goal. */
export function computeStreak(days, today = todayKey()) {
  let streak = 0
  let offset = dayMetGoal(days, today) ? 0 : 1

  while (dayMetGoal(days, offsetDateKey(today, -offset))) {
    streak++
    offset++
  }

  return streak
}

export function useWaterTracker() {
  const [state, setState] = useState(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const today = todayKey()
  const todayData = state.days[today] ?? { intakeMl: 0, entries: [] }
  const progress = Math.min((todayData.intakeMl / state.dailyGoalMl) * 100, 100)
  const goalReached = todayData.intakeMl >= state.dailyGoalMl
  const streak = computeStreak(state.days, today)

  const addWater = useCallback((amountMl) => {
    if (amountMl <= 0) return
    setState((prev) => {
      const next = ensureToday({ ...prev, days: { ...prev.days } })
      const day = { ...next.days[today] }
      day.intakeMl += amountMl
      day.entries = [
        ...day.entries,
        { amountMl, time: new Date().toISOString() },
      ]
      next.days[today] = day
      return next
    })
  }, [today])

  const undoLast = useCallback(() => {
    setState((prev) => {
      const day = prev.days[today]
      if (!day?.entries.length) return prev
      const next = ensureToday({ ...prev, days: { ...prev.days } })
      const updated = { ...next.days[today] }
      const last = updated.entries[updated.entries.length - 1]
      updated.entries = updated.entries.slice(0, -1)
      updated.intakeMl = Math.max(0, updated.intakeMl - last.amountMl)
      next.days[today] = updated
      return next
    })
  }, [today])

  const setDailyGoal = useCallback((dailyGoalMl) => {
    const goal = Math.max(250, dailyGoalMl)
    setState((prev) => {
      const next = { ...prev, dailyGoalMl: goal }
      const todayDay = prev.days[today]
      if (!todayDay?.entries.length) {
        next.days = {
          ...prev.days,
          [today]: {
            intakeMl: todayDay?.intakeMl ?? 0,
            entries: todayDay?.entries ?? [],
            goalMl: goal,
          },
        }
      }
      return next
    })
  }, [today])

  const setReminderInterval = useCallback((reminderIntervalMin) => {
    setState((prev) => ({
      ...prev,
      reminderIntervalMin: Math.max(15, reminderIntervalMin),
    }))
  }, [])

  const setRemindersEnabled = useCallback((remindersEnabled) => {
    setState((prev) => ({ ...prev, remindersEnabled }))
  }, [])

  const resetToday = useCallback(() => {
    setState((prev) => {
      const next = { ...prev, days: { ...prev.days } }
      next.days[today] = { intakeMl: 0, entries: [], goalMl: prev.dailyGoalMl }
      return next
    })
  }, [today])

  return {
    dailyGoalMl: state.dailyGoalMl,
    reminderIntervalMin: state.reminderIntervalMin,
    remindersEnabled: state.remindersEnabled,
    intakeMl: todayData.intakeMl,
    entries: todayData.entries,
    progress,
    goalReached,
    streak,
    addWater,
    undoLast,
    setDailyGoal,
    setReminderInterval,
    setRemindersEnabled,
    resetToday,
  }
}
