document.addEventListener('DOMContentLoaded', function() {
    const userRole = localStorage.getItem('userRole');
    const maintenanceLink = document.getElementById('maintenance-menu');
    const logoutBtn = document.getElementById('logout-btn');
    
    // --- Page Protection ---
    // Get the current page filename
    const currentPage = window.location.pathname.split('/').pop();

    if (!userRole) {
        // If no one is logged in, send to login (except if on login/register)
        if (currentPage !== 'login.html' && currentPage !== 'index.html') {
            window.location.href = 'login.html';
        }
    } else if (userRole === 'admin') {
        // If user is admin, show the maintenance link
        if (maintenanceLink) {
            maintenanceLink.style.display = 'block';
        }
    } else if (userRole === 'user') {
        // If user is NOT admin and tries to access maintenance.html, redirect
        if (currentPage === 'maintenance.html') {
            alert('Access Denied. You are not an admin.');
            window.location.href = 'dashboard.html';
        }
    }

    // Handle logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(event) {
            event.preventDefault();
            
            // Clear the role and send back to login
            localStorage.removeItem('userRole');
            window.location.href = 'login.html';
        });
    }
});