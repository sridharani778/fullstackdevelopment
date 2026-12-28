// Using Promise (then/catch)

function fetchUserWithPromise() {
    fetch('https://jsonplaceholder.typicode.com/users/1')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json(); // Parse JSON from the response
        })
        .then(data => {
            console.log('User data (with promise):', data);
        })
        .catch(error => {
            console.error('Fetch error:', error);
        });
    }

// Using async/await (more modern and readable)

async function fetchUserWithAsync() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users/1'
        );

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();

        console.log('User data (with async/await):', data);
    } catch (error) {
        console.error('Fetch error:', error);
    }
}
// call the functions to see the output
fetchUserWithPromise();
fetchUserWithAsync();