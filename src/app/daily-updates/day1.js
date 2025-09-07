// Day 1: Promises & Callbacks
// Exercise: Write a function getNumber() that returns a promise which resolves after 2 seconds with a random number.
// Chain multiple .then() calls to transform the number.

function getNumber() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(Math.random());
        }, 2000);
    });
}

getNumber()
    .then(num => num * 100)  // Multiply by 100
    .then(num => Math.floor(num))  // Floor to integer
    .then(num => {
        console.log('Transformed number:', num);
        return num;
    });
