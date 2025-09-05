// app.js
// Navigation menu functionality
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');

// Navigation menu click
navItems.forEach(item => {
    item.addEventListener('click', () => {
        // Update active nav item
        navItems.forEach(nav => nav.classList.remove('active'));
        item.classList.add('active');
        
        // Show corresponding content section
        const target = item.getAttribute('data-target');
        contentSections.forEach(section => {
            section.classList.remove('active');
            if (section.id === target) {
                section.classList.add('active');
            }
        });
    });
});

// Workout card interactions
const workoutButtons = document.querySelectorAll('.workout-actions .btn');
workoutButtons.forEach(button => {
    button.addEventListener('click', function() {
        const workoutCard = this.closest('.workout-card');
        const workoutName = workoutCard.querySelector('h3').textContent;
        
        if (this.textContent === 'Start' || this.textContent === 'Resume') {
            alert(`Starting your ${workoutName} workout!`);
            this.textContent = 'Pause';
        } else if (this.textContent === 'Pause') {
            alert(`Pausing your ${workoutName} workout!`);
            this.textContent = 'Resume';
        } else if (this.textContent === 'Continue') {
            alert(`Continuing your ${workoutName} workout!`);
            this.textContent = 'Pause';
        }
    });
});

// Simulate progress updates (in a real app, this would come from backend)
function updateProgress() {
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach(bar => {
        const currentWidth = parseInt(bar.style.width);
        if (currentWidth < 100) {
            bar.style.width = `${currentWidth + 5}%`;
            bar.closest('.workout-card').querySelector('p:last-child').textContent = 
                `${currentWidth + 5}% completed`;
        }
    });
}

// Update progress every 30 seconds (simulated)
setInterval(updateProgress, 30000);