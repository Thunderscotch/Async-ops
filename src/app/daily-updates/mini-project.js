async function fetchPosts(searchTerm) {
    if (!searchTerm) {
        console.log('Please provide a search term.');
        return;
    }
    
    console.log('Loading...');
    
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${searchTerm}`);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const posts = await response.json();
        
        if (posts.length === 0) {
            console.log('No posts found for the search term.');
        } else {
            console.log('Fetched posts:');
            posts.forEach(post => {
                console.log(`- ${post.title}`);
            }
        );
        console.log("post raw data", posts);            
        }
    } catch (error) {
        console.log('API failed, please try again. Error:', error.message);
    }
}

// Example usage
fetchPosts('qui');  // Search for posts with 'qui' in title
