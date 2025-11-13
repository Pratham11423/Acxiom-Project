document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;

        // Send the data to the server
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email: email, password: password })
        });

        const data = await response.json();

        if (data.success) {
            // Server approved login. Save role and redirect.
            localStorage.setItem('userRole', data.role);
            window.location.href = 'dashboard.html';
        } else {
            // Handle bad login
            alert(data.message || 'Login failed.');
        }
    });
});
