document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const userMenu = document.querySelector('.user-menu');
    const authButtons = document.querySelector('.auth-buttons');
    const avatar = document.querySelector('.avatar');
    const userDropdown = document.querySelector('.user-dropdown');
    const logoutButton = document.querySelector('.logout');
    const profileEmail = document.querySelector('.profile-email');

    // Check login status on page load
    checkLoginStatus();

    // Toggle dropdown when clicking on avatar
    if (avatar) {
        avatar.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            userDropdown.classList.toggle('show');
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (userDropdown && userDropdown.classList.contains('show') && !userMenu.contains(e.target)) {
            userDropdown.classList.remove('show');
        }
    });

    // Handle logout
    if (logoutButton) {
        logoutButton.addEventListener('click', function(e) {
            e.preventDefault();
            logout();
        });
    }

    async function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const token = localStorage.getItem('token');
        const userEmail = localStorage.getItem('userEmail');
        const userName = localStorage.getItem('userName');

        if (isLoggedIn && token && userEmail) {
            try {
                // Verify token is valid by getting current user
                // This is optional and can be removed if you don't want to verify on every page load
                // await API.auth.getCurrentUser(token);
                
                // Show user menu
                if (userMenu) userMenu.classList.remove('hidden');
                // Hide auth buttons
                if (authButtons) authButtons.classList.add('hidden');
                // Update email display
                if (profileEmail) profileEmail.textContent = userEmail;
                
                // If we have a user name, display it
                if (userName && avatar) {
                    // You could also update the avatar with user's initials or profile picture
                    // avatar.textContent = userName.split(' ').map(n => n[0]).join('');
                }
            } catch (error) {
                console.error('Token validation failed:', error);
                // If token validation fails, log the user out
                logout();
            }
        } else {
            // Hide user menu
            if (userMenu) userMenu.classList.add('hidden');
            // Show auth buttons
            if (authButtons) authButtons.classList.remove('hidden');
        }
    }

    function logout() {
        // Clear all auth data from localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userId');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userName');
        
        // Update UI
        checkLoginStatus();
        
        // Close dropdown if open
        if (userDropdown) {
            userDropdown.classList.remove('show');
        }
        
        // Redirect to home page
        window.location.href = 'index.html';
    }
});