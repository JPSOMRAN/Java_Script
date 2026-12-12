// 1. Loop summing numbers from 1 to 5
let total = 0; // Must be `let` because `total` gets reassigned on every iteration

for (let i = 1; i <= 5; i++) { // Must be `let` because `i` increments from 1 to 5
  total += i;
}

console.log("Sum 1..5:", total); // 15

// 2. Example where `const` fits cleanly alongside `let`
const maxLimit = 5; // Fixed value — never reassigned
let runningTotal = 0;

for (let step = 1; step <= maxLimit; step++) {
  runningTotal += step;
}

console.log(`Sum up to ${maxLimit}:`, runningTotal); // 15