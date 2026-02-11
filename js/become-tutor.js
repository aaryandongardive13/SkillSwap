document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const token = localStorage.getItem('token');
    
    // Get form and registration section
    const form = document.getElementById('tutorRegistrationForm');
    const registrationSection = document.querySelector('.tutor-registration');
    
    // If user is not logged in, show login message
    if (!isLoggedIn || !token) {
        if (registrationSection) {
            registrationSection.innerHTML = `
                <div class="container">
                    <div class="registration-header">
                        <h1>Become a Tutor</h1>
                        <p>Please log in to continue</p>
                    </div>
                    <div class="login-required">
                        <p>You need to be logged in to become a tutor.</p>
                        <div class="login-buttons">
                            <a href="login.html" class="btn btn-primary">Login</a>
                            <a href="register.html" class="btn btn-secondary">Register</a>
                        </div>
                    </div>
                </div>
            `;
        }
    }
    
    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            this.classList.toggle('active');
        });
    });

    // Intersection Observer for animations
    const animatedElements = document.querySelectorAll('.benefit-card, .step, .testimonial-card, .faq-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    animatedElements.forEach(element => {
        element.style.animationPlayState = 'paused';
        observer.observe(element);
    });

    // Smooth scroll for CTA buttons
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Add hover effect to benefit cards
    const benefitCards = document.querySelectorAll('.benefit-card');
    
    benefitCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Add parallax effect to hero section
    const hero = document.querySelector('.hero');
    let ticking = false;

    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrolled = window.pageYOffset;
                const rate = scrolled * 0.5;
                
                if (hero) {
                    hero.style.backgroundPosition = `center ${rate}px`;
                }
                
                ticking = false;
            });

            ticking = true;
        }
    });

    // Only proceed with form handling if user is logged in
    if (isLoggedIn && token && form) {
        const premiumToggle = document.getElementById('premiumOption');
        
        // Pre-fill email field with user's email
        const emailField = document.getElementById('email');
        if (emailField) {
            emailField.value = localStorage.getItem('userEmail') || '';
        }

        // Initialize file input styling
        initializeFileInputs();
        
        // Initialize FAQ accordion
        initializeFAQ();

        // Form validation and submission
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            if (!validateForm()) {
                return;
            }

            // Show loading state
            const submitButton = form.querySelector('button[type="submit"]');
            const btnText = submitButton.querySelector('.btn-text');
            const spinner = submitButton.querySelector('.spinner');
            
            btnText.textContent = 'Processing...';
            spinner.classList.remove('hidden');
            submitButton.disabled = true;

            try {
                // Create FormData object
                const formData = new FormData(form);
                
                // Handle availability checkboxes
                const availabilityCheckboxes = form.querySelectorAll('input[name="availability[]"]:checked');
                const availabilityValues = Array.from(availabilityCheckboxes).map(cb => cb.value);
                
                // Remove individual availability checkboxes from formData
                for (let pair of formData.entries()) {
                    if (pair[0] === 'availability[]') {
                        formData.delete(pair[0]);
                    }
                }
                
                // Add availability as a comma-separated string
                formData.append('availability', availabilityValues.join(','));
                
                // Add premium status
                formData.append('isPremium', premiumToggle.checked);

                // Call API to submit tutor application
                await submitTutorApplication(formData, token);

                // Show success message
                showNotification('Application submitted successfully! We will review your application and get back to you soon.', 'success');
                
                // Reset form
                form.reset();
                
                // Redirect to success page
                setTimeout(() => {
                    window.location.href = 'tutor-application-success.html';
                }, 1500);

            } catch (error) {
                console.error('Error submitting tutor application:', error);
                showNotification(error.message || 'There was an error submitting your application. Please try again.', 'error');
            } finally {
                // Reset button state
                btnText.textContent = 'Submit Application';
                spinner.classList.add('hidden');
                submitButton.disabled = false;
            }
        });
    }

    // Profile photo preview functionality removed as the upload section has been removed

    // Documents validation code removed as there's no documents field in the form
});

function validateForm() {
    const requiredFields = document.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim() && field.type !== 'checkbox') {
            isValid = false;
            field.classList.add('error');
            showFieldError(field, 'This field is required');
        } else {
            field.classList.remove('error');
            removeFieldError(field);
        }
    });

    // Validate email format
    const emailField = document.getElementById('email');
    if (emailField.value && !isValidEmail(emailField.value)) {
        isValid = false;
        emailField.classList.add('error');
        showFieldError(emailField, 'Please enter a valid email address');
    }

    // Validate phone format
    const phoneField = document.getElementById('phone');
    if (phoneField.value && !isValidPhone(phoneField.value)) {
        isValid = false;
        phoneField.classList.add('error');
        showFieldError(phoneField, 'Please enter a valid phone number');
    }
    
    // Validate hourly rate
    const hourlyRateField = document.getElementById('hourlyRate');
    if (hourlyRateField && hourlyRateField.value) {
        const rate = parseFloat(hourlyRateField.value);
        if (isNaN(rate) || rate <= 0) {
            isValid = false;
            hourlyRateField.classList.add('error');
            showFieldError(hourlyRateField, 'Please enter a valid hourly rate');
        }
    }
    
    // Validate availability checkboxes
    const availabilityCheckboxes = document.querySelectorAll('input[name="availability[]"]:checked');
    if (availabilityCheckboxes.length === 0) {
        isValid = false;
        const availabilityContainer = document.querySelector('.checkbox-group');
        availabilityContainer.classList.add('error');
        
        // Find the parent form-group to show error
        const formGroup = availabilityContainer.closest('.form-group');
        if (formGroup) {
            showFieldError(formGroup, 'Please select at least one availability option');
        }
    }
    
    // Validate agreement checkboxes
    const agreementCheckbox = document.getElementById('agreement');
    if (agreementCheckbox && !agreementCheckbox.checked) {
        isValid = false;
        agreementCheckbox.classList.add('error');
        const formGroup = agreementCheckbox.closest('.form-group');
        if (formGroup) {
            showFieldError(formGroup, 'You must agree to the terms and conditions');
        }
    }
    
    // Validate certification checkbox
    const certificationCheckbox = document.getElementById('certification');
    if (certificationCheckbox && !certificationCheckbox.checked) {
        isValid = false;
        certificationCheckbox.classList.add('error');
        const formGroup = certificationCheckbox.closest('.form-group');
        if (formGroup) {
            showFieldError(formGroup, 'You must certify that all information is accurate');
        }
    }

    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone) {
    return /^[0-9]{10}$/.test(phone.replace(/[^0-9]/g, ''));
}

function showFieldError(field, message) {
    const errorDiv = field.parentElement.querySelector('.error-message') || 
                    document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    
    if (!field.parentElement.querySelector('.error-message')) {
        field.parentElement.appendChild(errorDiv);
    }
}

function removeFieldError(field) {
    const errorDiv = field.parentElement.querySelector('.error-message');
    if (errorDiv) {
        errorDiv.remove();
    }
}

function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => notification.classList.add('show'), 100);

    // Remove after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

async function submitTutorApplication(formData, token) {
    // Add authorization header with token
    const headers = {
        'Authorization': `Bearer ${token}`
    };
    
    // Log the form data for debugging
    console.log('Submitting tutor application with data:');
    for (let [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
    }
    
    // Make API request
    const response = await fetch(`${API_URL}/tutor/register`, {
        method: 'POST',
        headers: headers,
        body: formData
    });
    
    // Check if response is ok
    if (!response.ok) {
        // Try to get error message from response
        let errorMessage = 'Failed to submit application';
        try {
            const errorData = await response.json();
            errorMessage = errorData.error || errorMessage;
        } catch (e) {
            console.error('Error parsing error response:', e);
        }
        throw new Error(errorMessage);
    }
    
    // Parse and return response data
    const text = await response.text();
    return text ? JSON.parse(text) : {};
}

function initializeFileInputs() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    
    fileInputs.forEach(input => {
        const wrapper = document.createElement('div');
        wrapper.className = 'file-input-wrapper';
        
        const label = document.createElement('label');
        label.className = 'file-input-label';
        label.innerHTML = `<i class="fas fa-upload"></i> Choose File`;
        
        const fileInfo = document.createElement('span');
        fileInfo.className = 'file-info';
        fileInfo.textContent = 'No file chosen';
        
        input.parentNode.insertBefore(wrapper, input);
        wrapper.appendChild(input);
        wrapper.appendChild(label);
        wrapper.appendChild(fileInfo);
        
        input.addEventListener('change', function() {
            const fileName = this.files.length > 0 ? 
                           (this.files.length > 1 ? `${this.files.length} files selected` : this.files[0].name) : 
                           'No file chosen';
            fileInfo.textContent = fileName;
        });
    });
}

function initializeFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faq => faq.classList.remove('active'));
            
            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}