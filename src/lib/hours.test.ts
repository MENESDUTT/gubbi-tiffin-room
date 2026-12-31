import assert from 'node:assert/strict';
import { test } from 'node:test';
import { restaurant } from '../data/restaurant.ts';
import { formatTime, getOpenStatus, isServing } from './hours.ts';

// 5 January 2027 is a Tuesday. The restaurant is closed on Mondays.
const at = (day: number, time: string) => new Date(`2027-01-0${day}T${time}:00+05:30`);
const status = (day: number, time: string) =>
  getOpenStatus(restaurant.openingHours, at(day, time)).text;

test('formats times the way people say them', () => {
  assert.equal(formatTime('06:30'), '6:30 am');
  assert.equal(formatTime('12:00'), '12 pm');
  assert.equal(formatTime('00:15'), '12:15 am');
  assert.equal(formatTime('21:00'), '9 pm');
});

test('opens and closes on the minute', () => {
  assert.equal(status(5, '06:29'), 'Closed, opens today at 6:30 am');
  assert.equal(status(5, '06:30'), 'Open now, until 9 pm');
  assert.equal(status(5, '20:30'), 'Closing soon, until 9 pm');
  assert.equal(status(5, '21:00'), 'Closed, opens tomorrow at 6:30 am');
});

test('skips the weekly closed day', () => {
  assert.equal(status(3, '22:00'), 'Closed, opens on Tuesday at 6:30 am');
  assert.equal(status(4, '10:00'), 'Closed, opens tomorrow at 6:30 am');
});

test('uses Bengaluru time for visitors in other countries', () => {
  const tuesday7amInBengaluru = new Date('2027-01-05T01:30:00Z');
  assert.ok(getOpenStatus(restaurant.openingHours, tuesday7amInBengaluru).isOpen);
});

test('only marks a section as serving on open days, within its hours', () => {
  const breakfast = { from: '06:30', until: '11:30' };
  const hours = restaurant.openingHours;
  assert.equal(isServing(breakfast, hours, at(5, '08:00')), true);
  assert.equal(isServing(breakfast, hours, at(5, '11:30')), false);
  assert.equal(isServing(breakfast, hours, at(4, '08:00')), false);
});
