import { useCallback, useEffect, useRef, useState } from 'react'

const REMINDER_MESSAGES = [
  'Time for a sip! Your body will thank you.',
  'Hydration check — grab a glass of water.',
  'Stay refreshed! Take a quick water break.',
  'Your water bottle misses you. Take a drink!',
  'A little water goes a long way. Drink up!',
]

function pickMessage() {
  return REMINDER_MESSAGES[Math.floor(Math.random() * REMINDER_MESSAGES.length)]
}

export function useReminders({ enabled, intervalMin, onRemind }) {
  const [permission, setPermission] = useState(
    () => (typeof Notification !== 'undefined' ? Notification.permission : 'unsupported'),
  )
  const lastReminderRef = useRef(Date.now())
  const onRemindRef = useRef(onRemind)

  useEffect(() => {
    onRemindRef.current = onRemind
  }, [onRemind])

  const requestPermission = useCallback(async () => {
    if (typeof Notification === 'undefined') return 'unsupported'
    const result = await Notification.requestPermission()
    setPermission(result)
    return result
  }, [])

  const fireReminder = useCallback(() => {
    lastReminderRef.current = Date.now()
    onRemindRef.current?.()

    if (permission === 'granted') {
      const notification = new Notification('💧 Time to drink water!', {
        body: pickMessage(),
        icon: '/favicon.svg',
        tag: 'hydrotrack-reminder',
      })
      notification.onclick = () => window.focus()
    }
  }, [permission])

  useEffect(() => {
    if (!enabled || intervalMin <= 0) return

    const intervalMs = intervalMin * 60 * 1000

    const tick = () => {
      const elapsed = Date.now() - lastReminderRef.current
      if (elapsed >= intervalMs) {
        fireReminder()
      }
    }

    const id = setInterval(tick, 30_000)
    tick()
    return () => clearInterval(id)
  }, [enabled, intervalMin, fireReminder])

  const minutesUntilNext = enabled
    ? Math.max(
        0,
        intervalMin - Math.floor((Date.now() - lastReminderRef.current) / 60_000),
      )
    : null

  return { permission, requestPermission, fireReminder, minutesUntilNext }
}
