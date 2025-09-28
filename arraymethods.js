// Some array methods
let nums = [2, 4, 6, 8, 10];

// map
let half = nums.map(n => n / 2);

// filter
let big = nums.filter(n => n > 5);

// reduce
let total = nums.reduce((sum, n) => sum + n, 0);

console.log(half);
console.log(big);
console.log("Sum =", total);