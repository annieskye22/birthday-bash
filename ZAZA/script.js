document.addEventListener('DOMContentLoaded', () => {

    const terminalInput = document.getElementById('terminal-input');
    const terminalHistory = document.getElementById('terminal-history');
    
    // --- CHANGE THIS to your secret answer (must be all lowercase) ---
    const correctAnswer = "daiki aiome"; 
    
    // 1. Configure Typed.js
    new Typed('#typed-text', {
        strings: [
            'Initializing birthday protocol...',
            'Authenticating user...',
            'ACCESS REQUIRES PASSPHRASE.',
            '^2000', // This makes it pause for 2 seconds
            'HINT: my favourite character in kurukos basketball?' // <-- CHANGE YOUR HINT
        ],
        typeSpeed: 40,
        backSpeed: 20,
        showCursor: false,
    });

    // 2. Listen for the 'Enter' key in the input
    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.trim();
            const userAnswer = command.toLowerCase();

            // Add the command to the history so he can see what he typed
            const historyLine = document.createElement('div');
            historyLine.innerHTML = `<span class="prompt">$</span> ${command}`;
            terminalHistory.appendChild(historyLine);

            // Check the answer
            if (userAnswer === correctAnswer) {
                // Correct!
                const successLine = document.createElement('div');
                successLine.textContent = 'Access Granted. Loading reward...';
                successLine.style.color = '#4CAF50'; // Green text
                terminalHistory.appendChild(successLine);

                // Redirect him to the reward page
                setTimeout(() => {
                    window.location.href = 'birthday.html';
                }, 1500);

            } else {
                // Wrong!
                const errorLine = document.createElement('div');
                errorLine.textContent = `Access Denied: Incorrect passphrase.`;
                errorLine.style.color = '#ff6b6b'; // Red text
                terminalHistory.appendChild(errorLine);
            }

            // Clear the input for the next try
            terminalInput.value = '';
            
            // Auto-scroll to the bottom
            const terminalContent = document.getElementById('terminal-content');
            terminalContent.scrollTop = terminalContent.scrollHeight;
        }
    });
});