console.log(10 === "10"); // false (Number is not equal to String)
console.log(10 == "10");  // true  (Avoid this!)
console.log(10 !== 5);    // true  (Strict "not equal")console.log(0 === false);       // false — Number vs. Boolean (no type conversion)
console.log(0 == false);        // true  — `false` coerces to `0`

console.log("" === false);      // false — String vs. Boolean
console.log("" == false);       // true  — both coerce to `0`

console.log(null === undefined);// false — different types
console.log(null == undefined); // true  — special rule in JS: `null` loosely equals only `undefined`

console.log(NaN === NaN);       // false — `NaN` is never strictly equal to anything, even itself
console.log(Number.isNaN(NaN));// true  — use `Number.isNaN()` to check for `NaN` reliably

console.log("10" !== 10);      // true  — different types, so strictly not equal
console.log("10" != 10);       // false — `"10"` coerces to `10`, so loosely equal

console.log(null !== undefined);// true  — different types
console.log(null != undefined); // false — loosely equal to each other

const a = { role: "admin" };
const b = { role: "admin" };
const c = a;

console.log(a === b); // false — two distinct objects in memory
console.log(a === c); // true  — both point to the exact same object reference
//console.log([] === []); // false — two separate array instances

console.log(10 > 2);         // true  — numeric comparison
console.log("10" > "2");     // false — lexicographical (dictionary) order: `'1'` comes before `'2'`
console.log("10" > 2);       // true  — `"10"` coerces to number `10` when compared with a number