document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('membership-form');

    form.addEventListener('submit', async function(event) {
        event.preventDefault(); // Stop the form from reloading the page
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        // --- ADDED THIS LINE ---
        const password = document.getElementById('password').value; 
        
        // Get the selected radio button value
        const membershipPlan = document.querySelector('input[name="membership"]:checked').value;

        // Send the data to the server
        const response = await fetch('/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password, // --- ADDED THIS LINE ---
                membership: membershipPlan
            })
        });

        const data = await response.json();

        if (data.success) {
            alert('Registration successful! Please log in.');
            // Send user to the login page
            window.location.href = 'login.html';
        } else {
            // --- UPDATED THIS LINE ---
            alert('Registration failed: ' + data.message); // Show server error
        }
    });
});