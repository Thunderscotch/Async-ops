// Day 6: Practical Exercises

// Exercise 1: Sequential API Calls
// Use fetch to call https://jsonplaceholder.typicode.com/posts/1
// After retrieving, call /users/1
// Combine both responses into a single object.

async function fetchSequential() {
    try {
        const postResponse = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        const post = await postResponse.json();
        
        const userResponse = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const user = await userResponse.json();
        
        const combined = {
            post: post,
            user: user
        };
        
        console.log(combined);
    } catch (error) {
        console.log('Error:', error);
    }
}

fetchSequential();

// Exercise 2: Error Simulation
// Call an invalid URL with fetch.
// Use try...catch to gracefully display "API failed, please try again".

async function fetchInvalid() {
    try {
        const response = await fetch('https://invalid.url');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.log("API failed, please try again");
    }
}

fetchInvalid();
