import assert from 'node:assert/strict'
import test from 'node:test'
import { haversineKm } from '../src/lib/geo.ts'

const halfCircumferenceKm = Math.PI * 6371

test('coincident points have zero distance', () => {
  const point = { lat: -87.5, lon: 0 }
  assert.equal(haversineKm(point, point), 0)
})

test('opposite points are half a circumference apart', () => {
  for (let lat = -89; lat <= 89; lat += 0.5) {
    for (const lon of [0, 40, 88]) {
      const distance = haversineKm({ lat, lon }, { lat: -lat, lon: lon - 180 })
      assert.ok(Math.abs(distance - halfCircumferenceKm) < 0.001, `lat=${lat}, lon=${lon}, distance=${distance}`)
    }
  }
})

test('near-antipodal equatorial points retain their separation', () => {
  const longitude = 179.999
  const start = { lat: 0, lon: 0 }
  const end = { lat: 0, lon: longitude }
  const expected = halfCircumferenceKm * longitude / 180
  const distance = haversineKm(start, end)
  assert.ok(Math.abs(distance - expected) < 0.001)
  assert.equal(distance, haversineKm(end, start))
})
