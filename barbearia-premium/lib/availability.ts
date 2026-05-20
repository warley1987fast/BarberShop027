import { minutesToTime, overlaps, timeToMinutes } from './utils'

type BusinessHour = { day_of_week: number; open_time: string; close_time: string; is_closed: boolean }
type ExistingAppointment = { appointment_time: string; status: string; services?: { duration_minutes: number } | null }
type Blocked = { start_time: string; end_time: string; blocked_date: string; barber_id?: string | null }

export function generateAvailableSlots(params: {
  date: string
  serviceDuration: number
  businessHours: BusinessHour[]
  appointments: ExistingAppointment[]
  blockedTimes: Blocked[]
  interval?: number
}) {
  const { date, serviceDuration, businessHours, appointments, blockedTimes, interval = 30 } = params
  const day = new Date(`${date}T12:00:00`).getDay()
  const hour = businessHours.find(h => Number(h.day_of_week) === day)
  if (!hour || hour.is_closed) return []

  const open = timeToMinutes(hour.open_time)
  const close = timeToMinutes(hour.close_time)
  const now = new Date()
  const today = now.toISOString().slice(0,10)
  const slots: string[] = []

  for (let min = open; min + serviceDuration <= close; min += interval) {
    const time = minutesToTime(min)
    if (date === today) {
      const currentMinutes = now.getHours() * 60 + now.getMinutes()
      if (min <= currentMinutes) continue
    }
    const conflictsAppointment = appointments
      .filter(a => a.status !== 'cancelado')
      .some(a => overlaps(time, serviceDuration, a.appointment_time, a.services?.duration_minutes || interval))
    const conflictsBlock = blockedTimes.some(b => overlaps(time, serviceDuration, b.start_time, timeToMinutes(b.end_time) - timeToMinutes(b.start_time)))
    if (!conflictsAppointment && !conflictsBlock) slots.push(time)
  }
  return slots
}
