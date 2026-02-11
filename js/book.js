document.addEventListener('DOMContentLoaded', async function() {
    // Get tutor information from URL parameters
    const params = new URLSearchParams(window.location.search);
    const tutorId = params.get('tutor_id');
    
    // Validate MongoDB ObjectId format
    if (!tutorId || !tutorId.match(/^[0-9a-fA-F]{24}$/)) {
        alert('Invalid tutor ID. Redirecting to find tutors page...');
        window.location.href = 'find_tutor.html';
        return;
    }

    // Set tutor information in the UI
    document.getElementById('tutorName').textContent = params.get('tutor_name') || 'Loading...';
    document.getElementById('tutorSpecialty').textContent = params.get('specialty') || '';
    document.getElementById('tutorRating').textContent = params.get('rating') || '0';
    document.getElementById('tutorSessions').textContent = params.get('sessions') || '0';
    document.getElementById('tutorId').value = tutorId;

    // Update tutor initial in avatar
    const tutorInitial = document.querySelector('.tutor-initial');
    const tutorName = params.get('tutor_name');
    if (tutorInitial && tutorName) {
        tutorInitial.textContent = tutorName.split(' ').map(n => n[0]).join('');
    }

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;

    // Handle form submission
    const bookingForm = document.getElementById('bookingForm');
    const successMessage = document.getElementById('successMessage');

    bookingForm.addEventListener('submit', async function(e) {
        e.preventDefault();

        // Check if user is logged in
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const token = localStorage.getItem('token');

        if (!isLoggedIn || !token) {
            alert('Please log in to book a session');
            window.location.href = 'login.html';
            return;
        }

        try {
            // Show loading state
            const submitButton = bookingForm.querySelector('.btn-book');
            const originalButtonText = submitButton.textContent;
            submitButton.textContent = 'Processing...';
            submitButton.disabled = true;

            // Get form data
            const formData = new FormData(bookingForm);
            const bookingData = {
                tutorId: formData.get('tutorId'),
                date: formData.get('date'),
                time: formData.get('time'),
                duration: parseInt(formData.get('duration')),
                topic: formData.get('topic'),
                notes: formData.get('notes')
            };

            // Make API request to create booking
            const response = await fetch(`${API_URL}/bookings`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(bookingData)
            });

            if (!response.ok) {
                throw new Error('Failed to create booking. Please try again.');
            }

            // Show success message
            bookingForm.classList.add('hidden');
            successMessage.classList.remove('hidden');
            successMessage.textContent = 'Booking successful!';

            // Remove the redirect, just show the success message
            submitButton.textContent = 'Booked Successfully';
            submitButton.disabled = true;

        } catch (error) {
            console.error('Booking error:', error);
            alert(error.message);
        } finally {
            // Reset button state
            const submitButton = bookingForm.querySelector('.btn-book');
            if (!successMessage.classList.contains('hidden')) {
                submitButton.textContent = 'Booked Successfully';
            } else {
                submitButton.textContent = originalButtonText;
                submitButton.disabled = false;
            }
        }
    });
});