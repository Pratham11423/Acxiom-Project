document.addEventListener('DOMContentLoaded', function() {
    // Requirement: By default - 6 months is selected.
    // This is already handled in the HTML with the 'checked' attribute,
    // but we can also enforce it here if needed.
    const defaultOption = document.getElementById('6months');
    if (defaultOption) {
        defaultOption.checked = true;
    }

    // Optional: Add form validation handling
    const form = document.getElementById('membership-form');
    form.addEventListener('submit', function(event) {
        event.preventDefault();
        // Basic validation check
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        if (name.trim() === '' || email.trim() === '') {
            alert('Please fill out all mandatory fields.');
        } else {
            alert('Form submitted successfully!');
            // Here you would normally send data to a backend
            form.reset();
            document.getElementById('6months').checked = true; // Reset default
        }
    });
});