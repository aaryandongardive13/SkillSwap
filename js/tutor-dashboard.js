// Check if user is logged in
const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
const token = localStorage.getItem('token');
const userId = localStorage.getItem('userId');
const userEmail = localStorage.getItem('userEmail');
const userName = localStorage.getItem('userName');

// Default data (will be replaced with API data when available)
let tutorData = {
    name: userName || "Tutor",
    rating: 0,
    reviewCount: 0,
    totalSessions: 0,
    monthSessions: 0,
    earnings: 0,
    imageUrl: "https://media.istockphoto.com/id/1393750072/vector/flat-white-icon-man-for-web-design-silhouette-flat-illustration-vector-illustration-stock.jpg?s=612x612&w=0&k=20&c=s9hO4SpyvrDIfELozPpiB_WtzQV9KhoMUP9R9gVohoU="
};

// Empty arrays for sessions and requests
let upcomingSessions = [];
let pendingRequests = [];

// Initialize dashboard
document.addEventListener('DOMContentLoaded', async () => {
    // Check if user is logged in
    if (!isLoggedIn || !token) {
        // Redirect to login page if not logged in
        window.location.href = 'login.html?redirect=tutor-dashboard.html';
        return;
    }
    
    // Try to load tutor data from API
    try {
        await loadTutorData();
    } catch (error) {
        console.error('Error loading tutor data:', error);
    }
    
    initializeProfile();
    displayUpcomingSessions();
    initializeAvailabilityGrid();
    displayPendingRequests();
});

// Load tutor data from API
async function loadTutorData() {
    try {
        // Try to get tutor profile data from API
        const response = await fetch(`${API_URL}/tutors/user/${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (response.ok) {
            const data = await response.json();
            if (data && data.data) {
                // Update tutorData with API data
                tutorData = {
                    ...tutorData,
                    ...data.data,
                    name: userName || data.data.user?.firstName + ' ' + data.data.user?.lastName || "Tutor",
                    rating: data.data.rating || 0,
                    reviewCount: data.data.reviewCount || 0
                };
                console.log('Tutor data loaded:', tutorData);
            }
        } else {
            console.log('No tutor profile found or not authorized');
        }
    } catch (error) {
        console.error('Error fetching tutor data:', error);
    }
}

// Initialize profile section
function initializeProfile() {
    document.getElementById('tutor-name').textContent = tutorData.name;
    document.getElementById('profile-image').src = tutorData.imageUrl;
    
    // Update quick stats
    const statElements = document.querySelectorAll('.quick-stats .stat-card p');
    if (statElements.length >= 3) {
        statElements[0].textContent = tutorData.totalSessions;
        statElements[1].textContent = tutorData.monthSessions;
        statElements[2].textContent = `$${tutorData.earnings}`;
    }
    
    document.getElementById('edit-profile-btn').addEventListener('click', () => {
        window.location.href = 'profile.html';
    });
}

// Display upcoming sessions
function displayUpcomingSessions() {
    const sessionsContainer = document.getElementById('upcoming-sessions');
    sessionsContainer.innerHTML = '';

    if (upcomingSessions.length === 0) {
        // Show empty state
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.innerHTML = `
            <p>You don't have any upcoming sessions yet.</p>
        `;
        sessionsContainer.appendChild(emptyState);
        return;
    }

    upcomingSessions.forEach(session => {
        const sessionCard = document.createElement('div');
        sessionCard.className = 'session-card';
        sessionCard.innerHTML = `
            <h3>${session.subject} with ${session.studentName}</h3>
            <p>Date: ${formatDate(session.date)}</p>
            <p>Time: ${session.time} (${session.duration} minutes)</p>
            <button class="btn" onclick="viewSessionDetails(${session.id})">View Details</button>
        `;
        sessionsContainer.appendChild(sessionCard);
    });
}

// Initialize availability grid
function initializeAvailabilityGrid() {
    const availabilityGrid = document.getElementById('availability-grid');
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const times = ['9:00', '10:00', '11:00', '14:00', '15:00', '16:00'];

    // Create header row
    days.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'time-slot';
        dayHeader.textContent = day;
        availabilityGrid.appendChild(dayHeader);
    });

    // Create time slots
    times.forEach(time => {
        days.forEach(day => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.dataset.day = day;
            timeSlot.dataset.time = time;
            timeSlot.textContent = time;
            
            // Random availability for demo purposes
            timeSlot.classList.add(Math.random() > 0.5 ? 'available' : 'unavailable');
            
            timeSlot.addEventListener('click', () => toggleAvailability(timeSlot));
            availabilityGrid.appendChild(timeSlot);
        });
    });
}

// Display pending requests
function displayPendingRequests() {
    const requestsContainer = document.getElementById('pending-requests');
    requestsContainer.innerHTML = '';

    if (pendingRequests.length === 0) {
        // Show empty state
        const emptyState = document.createElement('div');
        emptyState.className = 'empty-state';
        emptyState.innerHTML = `
            <p>You don't have any pending requests.</p>
        `;
        requestsContainer.appendChild(emptyState);
        return;
    }

    pendingRequests.forEach(request => {
        const requestCard = document.createElement('div');
        requestCard.className = 'request-card';
        requestCard.innerHTML = `
            <div>
                <h3>${request.subject} - ${request.studentName}</h3>
                <p>Date: ${formatDate(request.date)} at ${request.time}</p>
                <p>Duration: ${request.duration} minutes</p>
            </div>
            <div>
                <button class="btn accept-btn" onclick="acceptRequest(${request.id})">Accept</button>
                <button class="btn decline-btn" onclick="declineRequest(${request.id})">Decline</button>
            </div>
        `;
        requestsContainer.appendChild(requestCard);
    });
}

// Utility functions
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function toggleAvailability(timeSlot) {
    timeSlot.classList.toggle('available');
    timeSlot.classList.toggle('unavailable');
}

function viewSessionDetails(sessionId) {
    // Implement session details view
    alert(`Viewing details for session ${sessionId}`);
}

function acceptRequest(requestId) {
    // Implement request acceptance
    alert(`Accepting request ${requestId}`);
}

function declineRequest(requestId) {
    // Implement request declination
    alert(`Declining request ${requestId}`);
}

// Save availability changes
document.getElementById('save-availability').addEventListener('click', () => {
    // Implement saving availability to backend
    alert('Availability changes saved successfully!');
});