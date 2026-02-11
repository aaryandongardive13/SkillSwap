// Constants and Utilities
const API_URL = 'http://localhost:5000/api';

// Form Elements
const form = document.getElementById('tutorRegistrationForm');
const profilePhotoInput = document.getElementById('profilePhoto');
const photoPreview = document.getElementById('photoPreview');

// Form Validation
const validateForm = (formData) => {
    const errors = {};
    
    // Required fields validation
    const requiredFields = ['fullName', 'email', 'phone', 'location', 'bio', 'hourlyRate'];
    requiredFields.forEach(field => {
        if (!formData.get(field)?.trim()) {
            errors[field] = 'This field is required';
        }
    });

    // Availability validation
    const availabilityElements = document.querySelectorAll('input[name="availability"]:checked');
    if (availabilityElements.length === 0) {
        errors.availability = 'Please select at least one availability option';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const email = formData.get('email');
    if (email && !emailRegex.test(email)) {
        errors.email = 'Please enter a valid email address';
    }

    // Phone validation
    const phoneRegex = /^\+?[1-9]\d{9,14}$/;
    const phone = formData.get('phone');
    if (phone && !phoneRegex.test(phone)) {
        errors.phone = 'Please enter a valid phone number';
    }

    // Hourly rate validation
    const hourlyRate = parseFloat(formData.get('hourlyRate'));
    if (isNaN(hourlyRate) || hourlyRate <= 0) {
        errors.hourlyRate = 'Please enter a valid hourly rate';
    }

    return errors;
};

// Error Handling
const displayErrors = (errors) => {
    // Clear existing error messages
    clearErrors();

    // Display new error messages
    Object.entries(errors).forEach(([field, message]) => {
        const input = document.getElementById(field);
        if (input) {
            const errorDiv = document.createElement('div');
            errorDiv.className = 'error-message';
            errorDiv.textContent = message;
            input.parentNode.appendChild(errorDiv);
            input.classList.add('error');
        }
    });
};

const clearErrors = () => {
    document.querySelectorAll('.error-message').forEach(el => el.remove());
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
};

// UI Feedback
const showAlert = (message, type = 'error') => {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert ${type}-alert`;
    alertDiv.textContent = message;
    
    const container = document.querySelector('.registration-header') || document.body;
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => alertDiv.remove(), 5000);
};

// Form Submission Handler
const handleSubmit = async (event) => {
    event.preventDefault();
    clearErrors();

    const formData = new FormData(event.target);
    
    // Handle availability checkboxes
    const availabilityElements = document.querySelectorAll('input[name="availability"]:checked');
    const availability = Array.from(availabilityElements).map(el => el.value);
    formData.delete('availability'); // Remove any existing availability data
    availability.forEach(value => formData.append('availability', value));

    // Validate form
    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
        displayErrors(errors);
        return;
    }

    try {
        const token = localStorage.getItem('token');
        if (!token) {
            throw new Error('Please log in to continue');
        }

        const response = await fetch(`${API_URL}/tutor/register`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'Failed to register as tutor');
        }

        const data = await response.json();
        showAlert('Successfully registered as a tutor!', 'success');
        form.reset();
        
        // Reset photo preview
        if (photoPreview) {
            photoPreview.src = '';
            photoPreview.style.display = 'none';
        }

        // Redirect to tutor dashboard after short delay
        setTimeout(() => {
            window.location.href = '/tutor-dashboard.html';
        }, 2000);

    } catch (error) {
        showAlert(error.message);
        console.error('Registration error:', error);
    }
};

// Initialize Form Handling
document.addEventListener('DOMContentLoaded', () => {
    // We're not adding the submit event listener here to avoid conflicts with become-tutor.js
    // The form submission is now handled exclusively in become-tutor.js
    
    // Profile photo preview functionality removed as the upload section has been removed
});