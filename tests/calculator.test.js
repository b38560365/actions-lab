import test from 'node:test';
import assert from 'node:assert/strict';
import { add, subtract, multiply, divide } from '../src/calculator.js';

// + addition
test('adds positive numbers', () => {
  assert.equal(add(2, 3), 5);
});

test('adds negative numbers', () => {
  assert.equal(add(-2, 1), -1);
  assert.equal(add(-2, -3), -5);
});

// - subtraction
test('subtracts positive numbers', () => {
  assert.equal(subtract(5, 3), 2);
});

test('subtracts negative numbers', () => {
  assert.equal(subtract(-5, 3), -8);
  assert.equal(subtract(-5, -3), -2);
  assert.equal(subtract(3, 5), -2);
});

// * multiplication
test('multiplies numbers', () => {
  assert.equal(multiply(4, 3), 12);
  assert.equal(multiply(-4, 3), -12);
  assert.equal(multiply(-4, -3), 12);
});

// / division
test('divides numbers', () => {
  assert.equal(divide(10, 2), 5);
  assert.equal(divide(-10, 2), -5);
});

test('throws error when dividing by zero', () => {
  assert.throws(() => divide(5, 0), /Cannot divide by zero/);
});