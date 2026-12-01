import assert from 'node:assert/strict'
import test from 'node:test'
import {allocate, createTrip, distance, insert, legDistanceLabel, relocate, remaining, removeStop} from '../src/model.ts'

const origin = {name: 'Origin', lat: 0, lng: 0}
const east = {name: 'East', lat: 0, lng: 2}
const nearby = {name: 'Nearby', lat: 0, lng: 0.001}

test('a split leg retains both straight-line estimates after saving and reopening', () => {
  const original = createTrip('Open route', 10, 'open', origin, east, '')
  const draft = insert(original, 0, nearby)
  assert.equal(legDistanceLabel(draft, 0), '111 m')
  assert.equal(legDistanceLabel(draft, 1), '222 km')
  const saved = JSON.parse(JSON.stringify(draft))
  assert.deepEqual(saved.legs.map((_: unknown, i: number) => legDistanceLabel(saved, i)),
    [legDistanceLabel(draft, 0), legDistanceLabel(draft, 1)])
  assert.equal(legDistanceLabel(removeStop(saved, 1), 0), legDistanceLabel(original, 0))
})

test('both legs of a two-stop loop reflect the moved destination', () => {
  const loop = insert(createTrip('Loop', 6, 'loop', east, origin, ''), 0, nearby)
  assert.equal(legDistanceLabel(loop, 1), legDistanceLabel(loop, 0))
  const moved = {...loop, stops: [loop.stops[0], relocate(loop.stops[1], east, [loop.stops[0]])]}
  assert.equal(legDistanceLabel(moved, 0), '222 km')
  assert.equal(legDistanceLabel(moved, 1), '222 km')
  const closingSplit = insert(moved, 1, nearby)
  assert.equal(legDistanceLabel(closingSplit, 1), '222 km')
  assert.equal(legDistanceLabel(closingSplit, 2), '111 m')
})

test('crossing the date line measures the short arc', () => {
  const km = distance({...origin, lng: 179.9}, {...east, lng: -179.9})
  assert.ok(Math.abs(km - 22.24) < 0.01)
  assert.equal(distance(origin, origin), 0)
})

test('adding, changing and removing nights updates the budget independently of distance', () => {
  let trip = insert(createTrip('Travel nights', 12, 'open', origin, east, ''), 0, nearby)
  const available = remaining(trip)
  for (const nights of [2, 3, 0]) {
    trip = allocate(trip, 'legs', 0, nights)
    assert.equal(remaining(trip), available - nights)
    assert.equal(legDistanceLabel(trip, 0), '111 m')
  }
})
