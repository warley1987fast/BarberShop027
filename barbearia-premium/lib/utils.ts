import { addMinutes, format, isBefore, parse, parseISO } from 'date-fns'

export function money(value: number) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value || 0))
}
export function onlyDigits(value: string) { return value.replace(/\D/g, '') }
export function whatsappLink(phone?: string, text = 'Olá! Quero agendar um horário.') {
  const digits = onlyDigits(phone || '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}
export function timeToMinutes(time: string) {
  const [h, m] = time.slice(0,5).split(':').map(Number)
  return h * 60 + m
}
export function minutesToTime(total: number) {
  const h = Math.floor(total / 60).toString().padStart(2, '0')
  const m = (total % 60).toString().padStart(2, '0')
  return `${h}:${m}`
}
export function overlaps(aStart: string, aDuration: number, bStart: string, bDuration: number) {
  const a1 = timeToMinutes(aStart), a2 = a1 + aDuration
  const b1 = timeToMinutes(bStart), b2 = b1 + bDuration
  return a1 < b2 && b1 < a2
}
export function statusClass(status: string) {
  return status === 'confirmado' ? 'bg-emerald-500/15 text-emerald-300' : status === 'cancelado' ? 'bg-red-500/15 text-red-300' : status === 'concluído' ? 'bg-blue-500/15 text-blue-300' : 'bg-gold/15 text-gold'
}
