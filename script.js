// Get all the "Apply" buttons
const applyButtons = document.querySelectorAll('.apply-btn');

// Add a click event listener to each button
applyButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        // Prevent the link from navigating
        event.preventDefault(); 
        
        // Show a simple confirmation message
        alert('Application submitted!');

        // Here you would typically add logic to send data to a backend server.
        // For example:
        // const jobId = button.closest('.card').dataset.jobId;
        // fetch('/api/apply', { method: 'POST', body: JSON.stringify({ jobId: jobId }) });
    });
});