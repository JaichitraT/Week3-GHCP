const { add, subtract, multiply, divide } = require('../calculator');
describe('Calculator Functions', () => {
  test('addition: 2 + 3 = 5', () => {
    expect(add(2, 3)).toBe(5);
  });
  test('subtraction: 10 - 4 = 6', () => {
    expect(subtract(10, 4)).toBe(6);
  });
  test('multiplication: 45 * 2 = 90', () => {
    expect(multiply(45, 2)).toBe(90);
  });
  test('division: 20 / 5 = 4', () => {
    expect(divide(20, 5)).toBe(4);
  });
  test('addition: -1 + 1 = 0', () => {
    expect(add(-1, 1)).toBe(0);
  });
  test('subtraction: 0 - 5 = -5', () => {
    expect(subtract(0, 5)).toBe(-5);
  });
  test('multiplication: 0 * 100 = 0', () => {
    expect(multiply(0, 100)).toBe(0);
  });
  test('division: 5 / 2 = 2.5', () => {
    expect(divide(5, 2)).toBe(2.5);
  });
  test('division by zero throws error', () => {
    expect(() => divide(10, 0)).toThrow('Division by zero');
  });
});
