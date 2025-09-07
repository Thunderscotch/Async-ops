// Day 2: Async/Await Basics
// Exercise: Rewrite the getNumber() example using async/await.
// Add error handling for a rejected promise.

function getNumber() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const num = Math.random();
            if (num > 0.5) {
                resolve(num);
            } else {
                reject(new Error('Random number too low'));
            }
        }, 2000);
    });
}

async function main() {
    try {
        let num = await getNumber();
        num = num * 100;
        num = Math.floor(num);
        console.log('Transformed number:', num);
    } catch (error) {
        console.log('Error:', error.message);
    }
}

main();
