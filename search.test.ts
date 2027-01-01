import assert from 'node:assert/strict'
import { test } from 'node:test'
import { initial, update } from './search.ts'

test('switching to gyms keeps the chosen location and drops the specialty', () => {
  const start = update(initial, { type: 'move', location: 'Manchester' })
  const gym = update(start, { type: 'switch', kind: 'gym' })
  assert.deepEqual(gym, { kind: 'gym', location: 'Manchester', openLate: false })
  assert.equal('specialty' in gym, false)
  assert.equal(start.kind, 'trainer')
})

test('returning to trainers drops gym hours and starts with all specialties', () => {
  const gym = update(initial, { type: 'switch', kind: 'gym' })
  const late = update(gym, { type: 'hours', openLate: true })
  assert.deepEqual(update(late, { type: 'switch', kind: 'trainer' }), {
    kind: 'trainer', location: 'London', specialty: null
  })
})

test('moving city keeps the filters for this search', () => {
  const strength = update(initial, { type: 'specialty', specialty: 'Running' })
  assert.deepEqual(update(strength, { type: 'move', location: 'Leeds' }), {
    kind: 'trainer', location: 'Leeds', specialty: 'Running'
  })
})

test('selecting the same category preserves the current filters', () => {
  assert.equal(update(initial, { type: 'switch', kind: 'trainer' }), initial)
  const gym = update(initial, { type: 'switch', kind: 'gym' })
  const late = update(gym, { type: 'hours', openLate: true })
  assert.equal(update(late, { type: 'switch', kind: 'gym' }), late)
})

test('stale events from the previous category cannot add incompatible filters', () => {
  const gym = update(initial, { type: 'switch', kind: 'gym' })
  assert.equal(update(gym, { type: 'specialty', specialty: 'Running' }), gym)
  assert.equal(update(initial, { type: 'hours', openLate: true }), initial)
})
