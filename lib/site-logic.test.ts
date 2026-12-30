import test from 'node:test';
import assert from 'node:assert/strict';
import { getVisibleSlice, nextSlideIndex, prevSlideIndex, wrapIndex } from './carousel';
import { isQuoteFormValid, validateEmail, validateQuoteForm } from './validation';

test('carousel wrapIndex wraps positive and negative offsets cleanly', () => {
  assert.equal(wrapIndex(0, 6), 0);
  assert.equal(wrapIndex(6, 6), 0);
  assert.equal(wrapIndex(-1, 6), 5);
  assert.equal(wrapIndex(-7, 6), 5);
  assert.equal(wrapIndex(2, 0), 0);
});

test('nextSlideIndex and prevSlideIndex cycle through items', () => {
  assert.equal(nextSlideIndex(5, 6), 0);
  assert.equal(prevSlideIndex(0, 6), 5);
  assert.equal(nextSlideIndex(1, 3), 2);
});

test('getVisibleSlice returns wrapped circular window of requested size', () => {
  const services = ['01', '02', '03', '04', '05', '06'];
  assert.deepEqual(getVisibleSlice(services, 0, 3), ['01', '02', '03']);
  assert.deepEqual(getVisibleSlice(services, 4, 3), ['05', '06', '01']);
  assert.deepEqual(getVisibleSlice(services, 5, 4), ['06', '01', '02', '03']);
  assert.deepEqual(getVisibleSlice([], 0, 3), []);
});

test('validateEmail rejects empty or malformed addresses and accepts valid ones', () => {
  assert.equal(validateEmail(''), 'Email address is required.');
  assert.equal(validateEmail('invalid-email'), 'Please enter a valid email address.');
  assert.equal(validateEmail('client@kronabuild.com'), null);
});

test('validateQuoteForm returns errors for missing fields and passes valid payload', () => {
  const emptyErrors = validateQuoteForm({
    name: '',
    email: 'bad',
    service: '',
    phone: '123',
    message: 'hi',
  });
  assert.equal(isQuoteFormValid(emptyErrors), false);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.service);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.message);

  const validErrors = validateQuoteForm({
    name: 'Elena Rostova',
    email: 'elena@crestdev.com',
    service: 'Building Construction',
    phone: '+1 (952) 435-7106',
    message: 'Looking for structural build and turnkey interior planning for a 4-story commercial hub.',
  });
  assert.equal(isQuoteFormValid(validErrors), true);
});
