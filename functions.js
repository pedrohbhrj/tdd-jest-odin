export const calculator = () => {
  const sum = (a, b) => {
    return a + b;
  };

  const multiply = (a, b) => {
    return a * b;
  };
  const divide = (a, b) => {
    return a / b;
  };
  const subtract = (a, b) => {
    return a - b;
  };

  return {
    sum,
    multiply,
    divide,
    subtract,
  };
};

export const capitalize = (string) => {
  const firstChar = string.toLocaleUpperCase().charAt(0);
  return firstChar + string.substring(1);
};

export const reverseString = (string) => {
  let reversed = "";
  for (let i = string.length - 1; i >= 0; i--) {
    reversed += string.charAt(i);
  }
  return reversed;
};

// caesarCipher.js

export const caesarCipher = (str, shift) => {
  const realShift = shift % 26;

  const shiftChar = (char) => {
    const code = char.charCodeAt(0);

    if (code >= 65 && code <= 90) {
      return String.fromCharCode(((code - 65 + realShift) % 26) + 65);
    }

    if (code >= 97 && code <= 122) {
      return String.fromCharCode(((code - 97 + realShift) % 26) + 97);
    }
    return char;
  };

  return str.split("").map(shiftChar).join("");
};

export const analyzeArray = (numbers) => {
  let sum = 0;
  let average = 0;
  let min = Number.MAX_VALUE;
  let max = Number.MIN_VALUE;
  let length = numbers.length;

  for (let num of numbers) {
    if (num < min) {
      min = num;
    }
    if (num > max) {
      max = num;
    }
    sum += num;
  }
  average = sum / length;

  return {
    average,
    min,
    max,
    length,
  };
};

export const { sum, multiply, divide, subtract } = calculator();
