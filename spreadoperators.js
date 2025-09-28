// Spread operator
let a = [1, 2, 3];
let b = [4, 5];
let join = [...a, ...b];

let student = {name: "Solomon", age: 17};
let full = {...student, level: 200};

console.log(join);
console.log(full);