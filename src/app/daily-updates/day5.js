// Day 5: Event Loop & Concurrency
// Example code to demonstrate microtasks vs macrotasks

console.log("Start");
setTimeout(() => console.log("Timeout"), 0);
Promise.resolve().then(() => console.log("Promise"));
console.log("End");
