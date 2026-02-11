document.addEventListener('DOMContentLoaded', function () {
    const loginForm = document.querySelector('.login-form');
    const messageContainer = document.querySelector('.message-container');
    const passwordToggle = document.querySelector('.password-toggle');
    const passwordInput = document.getElementById('password');

    // Form Submission
    loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = passwordInput.value.trim();

        // Clear previous messages
        messageContainer.innerHTML = '';

        // Validate Email
        if (!validateEmail(email)) {
            showMessage('Please enter a valid email.', 'error');
            return;
        }

        // Validate Password
        if (password.length < 6) {
            showMessage('Password must be at least 6 characters.', 'error');
            return;
        }

        try {
            // Show loading message
            showMessage('Logging in...', 'info');

            // Call login API
            const response = await API.auth.login({ email, password });
            
            // Save token and user info
            localStorage.setItem('token', response.token);
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userId', response.user.id);
            localStorage.setItem('userRole', response.user.role);
            localStorage.setItem('userName', `${response.user.firstName} ${response.user.lastName}`);

            // Show success message
            showMessage('Login successful! Redirecting...', 'success');

            // Redirect to home page
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        } catch (error) {
            showMessage(error.message || 'Login failed. Please check your credentials.', 'error');
        }
    });

    // Password Toggle
    passwordToggle.addEventListener('click', function () {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        this.classList.toggle('fa-eye-slash');
    });

    // Email Validation Function
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    // Show Message Function
    function showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `${type}-message`;
        messageDiv.textContent = message;
        messageContainer.appendChild(messageDiv);

        // Remove message after 3 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
});