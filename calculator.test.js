import {
  analyzeArray,
  caesarCipher,
  capitalize,
  divide,
  multiply,
  reverseString,
  subtract,
  sum,
} from "./functions.js";

test("adds 1 + 2 , should return 3", () => {
  expect(sum(1, 2)).toBe(3);
});

test("subtract 5 - 4 , should return 1", () => {
  expect(subtract(5, 4)).toBe(1);
});

test("multiply 5 * 2 , should return 10", () => {
  expect(multiply(5, 2)).toBe(10);
});

test("divide 10 / 2 , should return 5", () => {
  expect(divide(10, 2)).toBe(5);
});

test("Name pedro should return Pedro", () => {
  expect(capitalize("pedro")).toBe("Pedro");
});

test("Reverse string , Pedro should return ordeP", () => {
  expect(reverseString("Pedro")).toBe("ordeP");
});

test("wrapping from z to a", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("case preservation", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("punctuation and spaces remain unchanged", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("Analyze Array", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toMatchObject({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
