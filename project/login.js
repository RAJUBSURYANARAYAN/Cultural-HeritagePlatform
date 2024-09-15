document.getElementById('loginButton').addEventListener('click', function() {
    // Get the values of the username and password fields
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();

    // Check if either the username or password is empty
    if (username === '' || password === '') {
        alert('Please fill in both username and password.');
    } else {
        window.location.href = 'india1.html';
    }
});
