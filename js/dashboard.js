document.addEventListener('DOMContentLoaded', async function() {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');

    if (!token || !userId) {
        window.location.href = 'login.html?redirect=dashboard.html';
        return;
    }

    try {
        // Load user's bookings
        const response = await apiRequest('/bookings', 'GET', null, token);
        
        // Update dashboard stats
        updateDashboardStats(response);
        
        // Separate bookings into upcoming and past
        const now = new Date();
        const upcomingSessions = response.filter(booking => new Date(booking.date) > now);
        const pastSessions = response.filter(booking => new Date(booking.date) <= now);

        // Display sessions
        displayUpcomingSessions(upcomingSessions);
        displayPastSessions(pastSessions);
        
        // Display learning progress
        displayLearningProgress(response);
    } catch (error) {
        console.error('Error loading dashboard:', error);
        showNotification('Failed to load dashboard data', 'error');
    }
});

function updateDashboardStats(bookings) {
    const totalSessions = document.getElementById('total-sessions');
    const learningHours = document.getElementById('learning-hours');
    const avgRating = document.getElementById('avg-rating');

    const total = bookings.length;
    const hours = bookings.reduce((acc, curr) => acc + (curr.duration / 60), 0);
    const ratings = bookings.filter(b => b.rating).map(b => b.rating);
    const avgRatingValue = ratings.length ? 
        (ratings.reduce((acc, curr) => acc + curr, 0) / ratings.length).toFixed(1) : 
        '0.0';

    totalSessions.textContent = total;
    learningHours.textContent = Math.round(hours);
    avgRating.textContent = avgRatingValue;
}

function displayUpcomingSessions(sessions) {
    const container = document.getElementById('upcoming-sessions-list');
    
    if (sessions.length === 0) {
        container.innerHTML = createEmptyState('No upcoming sessions', 'Book a session to start learning!');
        return;
    }

    container.innerHTML = sessions.map(session => createSessionCard(session, true)).join('');
}

function displayPastSessions(sessions) {
    const container = document.getElementById('past-sessions-list');
    
    if (sessions.length === 0) {
        container.innerHTML = createEmptyState('No past sessions', 'Your completed sessions will appear here');
        return;
    }

    container.innerHTML = sessions.map(session => createSessionCard(session, false)).join('');
}

function createSessionCard(session, isUpcoming) {
    return `
        <div class="session-card">
            <h3>${session.topic}</h3>
            <div class="session-info">
                <span><i class="fas fa-user"></i> ${session.tutorName}</span>
                <span><i class="fas fa-calendar"></i> ${formatDate(session.date)}</span>
                <span><i class="fas fa-clock"></i> ${session.time} (${session.duration} minutes)</span>
                ${session.status ? `<span><i class="fas fa-info-circle"></i> Status: ${session.status}</span>` : ''}
            </div>
            <div class="session-actions">
                ${isUpcoming ? `
                    <button class="btn btn-primary" onclick="joinSession('${session._id}')">Join Session</button>
                    <button class="btn btn-outline" onclick="rescheduleSession('${session._id}')">Reschedule</button>
                ` : `
                    <button class="btn btn-primary" onclick="viewSessionDetails('${session._id}')">View Details</button>
                    ${!session.rating ? `
                        <button class="btn btn-outline" onclick="rateSession('${session._id}')">Rate Session</button>
                    ` : ''}
                `}
            </div>
        </div>
    `;
}

function createEmptyState(title, message) {
    return `
        <div class="empty-state">
            <i class="fas fa-calendar-alt"></i>
            <h3>${title}</h3>
            <p>${message}</p>
            <a href="find_tutor.html" class="btn btn-primary">Find a Tutor</a>
        </div>
    `;
}

function displayLearningProgress(bookings) {
    const container = document.querySelector('.progress-cards');
    const skills = {};

    // Group sessions by skill/topic
    bookings.forEach(booking => {
        if (!skills[booking.topic]) {
            skills[booking.topic] = {
                completed: 0,
                total: 0,
                hours: 0
            };
        }
        
        skills[booking.topic].total++;
        if (new Date(booking.date) < new Date()) {
            skills[booking.topic].completed++;
        }
        skills[booking.topic].hours += booking.duration / 60;
    });

    const progressHTML = Object.entries(skills).map(([skill, data]) => `
        <div class="progress-card">
            <h3>${skill}</h3>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${(data.completed / data.total) * 100}%"></div>
            </div>
            <div class="progress-stats">
                <span>${data.completed}/${data.total} Sessions</span>
                <span>${Math.round(data.hours)} Hours</span>
            </div>
        </div>
    `).join('');

    container.innerHTML = progressHTML || createEmptyState('No Progress Yet', 'Book sessions to track your learning progress');
}

// Utility Functions
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });
}

// Session Actions
function joinSession(sessionId) {
    // Implement video call or redirect to meeting room
    alert('Joining session...');
}

function rescheduleSession(sessionId) {
    // Implement reschedule functionality
    alert('Reschedule functionality coming soon');
}

function viewSessionDetails(sessionId) {
    // Implement view details functionality
    window.location.href = `session-details.html?id=${sessionId}`;
}

function rateSession(sessionId) {
    // Implement rating functionality
    alert('Rating functionality coming soon');
}

// Show notification function
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}