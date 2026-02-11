// Handle authentication and user profile display for find_tutor.html
document.addEventListener('DOMContentLoaded', function() {
    const authButtons = document.querySelector('.auth-buttons');
    const userMenu = document.createElement('div');
    userMenu.className = 'user-menu hidden';
    
    // Create user menu HTML
    userMenu.innerHTML = `
        <div class="avatar">
            <span class="user-initial"></span>
        </div>
        <div class="user-dropdown">
            <div class="user-info">
                <span class="profile-email"></span>
            </div>
            <a href="profile.html" class="dropdown-item">
                <i class="fas fa-user"></i> My Profile
            </a>
            <a href="settings.html" class="dropdown-item">
                <i class="fas fa-cog"></i> Settings
            </a>
            <a href="#" class="dropdown-item logout">
                <i class="fas fa-sign-out-alt"></i> Logout
            </a>
        </div>
    `;

    // Insert user menu before auth buttons
    if (authButtons) {
        authButtons.parentNode.insertBefore(userMenu, authButtons);
    }

    // Check login status on page load
    checkLoginStatus();

    // Handle user menu interactions
    const avatar = userMenu.querySelector('.avatar');
    const userDropdown = userMenu.querySelector('.user-dropdown');
    const logoutButton = userMenu.querySelector('.logout');

    // Toggle dropdown when clicking on avatar
    avatar.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        userDropdown.classList.toggle('show');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (userDropdown.classList.contains('show') && !userMenu.contains(e.target)) {
            userDropdown.classList.remove('show');
        }
    });

    // Handle logout
    logoutButton.addEventListener('click', function(e) {
        e.preventDefault();
        logout();
    });

    function checkLoginStatus() {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const token = localStorage.getItem('token');
        const userEmail = localStorage.getItem('userEmail');
        const userName = localStorage.getItem('userName');

        if (isLoggedIn && token && userEmail) {
            // Show user menu
            userMenu.classList.remove('hidden');
            // Hide auth buttons
            if (authButtons) authButtons.classList.add('hidden');
            // Update email display
            const profileEmail = userMenu.querySelector('.profile-email');
            if (profileEmail) profileEmail.textContent = userEmail;
            
            // Update user initial
            const userInitial = userMenu.querySelector('.user-initial');
            if (userInitial && userName) {
                userInitial.textContent = userName.split(' ').map(n => n[0]).join('');
            }
        } else {
            // Hide user menu
            userMenu.classList.add('hidden');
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
        userDropdown.classList.remove('show');
        
        // Redirect to home page
        window.location.href = 'index.html';
    }
});
