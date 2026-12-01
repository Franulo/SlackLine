export type Place = {name: string; lng: number; lat: number}
export type Stop = Place & {id: string; days: number; note: string; customName?: boolean}
export type Leg = {id: string; days: number; note: string}
export type Trip = {
  id: string; name: string; mode: 'open' | 'loop'; total: number
  stops: Stop[]; legs: Leg[]; startDate: string; absolute: boolean
}
const newLeg = (): Leg => ({id: crypto.randomUUID(), days: 0, note: ''})
const GENERIC = 'Map stop'
const isGeneric = (name: string) => /^Map stop( \d+)?$/.test(name)
// "Map stop 1", "Map stop 2"… so an itinerary never lists identical names.
function genericName(others: Stop[]) {
  const used = others.flatMap(s => isGeneric(s.name) ? [Number(s.name.split(' ')[2] ?? 1)] : [])
  return GENERIC + ' ' + (Math.max(0, ...used) + 1)
}
const newStop = (place: Place, days: number, others: Stop[] = []): Stop =>
  ({...place, name: place.name === GENERIC ? genericName(others) : place.name, id: crypto.randomUUID(), days, note: ''})
/** Move a stop to a new place. A name the user typed is kept; otherwise the name follows the place. */
export function relocate(stop: Stop, place: Place, others: Stop[]): Stop {
  if (stop.customName) return {...stop, lng: place.lng, lat: place.lat}
  const name = place.name !== GENERIC ? place.name : isGeneric(stop.name) ? stop.name : genericName(others)
  return {...stop, lng: place.lng, lat: place.lat, name}
}
/** The name a stop gets when its custom name is cleared. */
export const defaultStopName = (trip: Trip, index: number) =>
  trip.stops[index] && isGeneric(trip.stops[index].name) ? trip.stops[index].name : genericName(trip.stops.filter((_, i) => i !== index))
export function renameStop(trip: Trip, index: number, value: string): Trip {
  const stop = trip.stops[index]
  if (!stop) return trip
  const name = value.trim().slice(0, 80)
  const next: Stop = name ? {...stop, name, customName: true}
    : {...stop, name: genericName(trip.stops.filter((_, i) => i !== index)), customName: false}
  return {...trip, stops: trip.stops.map((s, i) => i === index ? next : s)}
}

export function createTrip(name: string, total: number, mode: Trip['mode'], from: Place, to: Place, startDate: string): Trip {
  const budget = stayBudget(total)
  const stops = (mode === 'loop' ? [to] : [from, to]).map((place, index) => newStop(place, index < budget ? 1 : 0))
  return {id: crypto.randomUUID(), name, total, mode, stops, legs: [newLeg()], startDate, absolute: false}
}
export function stayBudget(days: number) {
  return Math.max(0, days - 1)
}
export function remaining(trip: Trip) {
  return stayBudget(trip.total) - [...trip.stops, ...trip.legs].reduce((sum, item) => sum + item.days, 0)
}
export function allocate(trip: Trip, kind: 'stops' | 'legs', index: number, days: number): Trip {
  const item = trip[kind][index]
  if (!item || !Number.isFinite(days)) return trip
  const value = Math.max(0, Math.min(Math.round(days), item.days + Math.max(0, remaining(trip))))
  if (value === item.days) return trip
  return {...trip, [kind]: trip[kind].map((entry, i) => i === index ? {...entry, days: value} : entry)}
}
export function insert(trip: Trip, index: number, place: Place): Trip {
  if (!trip.legs[index]) return trip
  const stop = newStop(place, remaining(trip) > 0 ? 1 : 0, trip.stops)
  return {...trip, stops: trip.stops.toSpliced(index + 1, 0, stop), legs: trip.legs.toSpliced(index + 1, 0, newLeg())}
}
export function removeStop(trip: Trip, index: number): Trip {
  if (index <= 0 || index >= trip.legs.length) return trip
  const first = trip.legs[index - 1], second = trip.legs[index]
  const merged = {...first, days: first.days + second.days, note: [first.note, second.note].filter(Boolean).join('\n')}
  return {...trip, stops: trip.stops.toSpliced(index, 1), legs: trip.legs.toSpliced(index - 1, 2, merged)}
}
export function distance(a: Place, b: Place) {
  const rad = Math.PI / 180
  const h = Math.sin((b.lat-a.lat)*rad/2)**2 + Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lng-a.lng)*rad/2)**2
  return 12742 * Math.asin(Math.sqrt(Math.min(1,h)))
}
const kilometers = new Intl.NumberFormat(undefined, {maximumFractionDigits: 1})
const wholeUnits = new Intl.NumberFormat(undefined, {maximumFractionDigits: 0})

/** Straight-line estimate from the leg's saved or provisional stop coordinates. */
export function legDistanceLabel(trip: Trip, index: number) {
  const from = trip.stops[index]
  const to = trip.stops[(index + 1) % trip.stops.length]
  const km = distance(from, to)
  if (km < 1) return wholeUnits.format(km * 1000) + ' m'
  return (km < 10 ? kilometers : wholeUnits).format(km) + ' km'
}
export function rangeLabel(trip: Trip, index: number, travel = false) {
  const offset = trip.stops.slice(0,index).reduce((n,s,i)=>n+s.days+trip.legs[i].days,0) + (travel ? trip.stops[index].days : 0)
  const count = travel ? trip.legs[index].days : trip.stops[index].days
  if (travel && !count) return 'Same-day travel'
  const label = (n: number) => {
    if (!trip.absolute || !trip.startDate) return String(n+1)
    const d = new Date(trip.startDate+'T12:00:00Z')
    d.setUTCDate(d.getUTCDate()+n)
    return d.toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'})
  }
  const prefix = trip.absolute && trip.startDate ? '' : count === 0 ? 'Day ' : 'Days '
  return prefix+label(offset)+(count>0?'–'+label(offset+count):'')
}
