document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const messageDiv = document.getElementById('message');

    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        
        if (!username || !password) {
            showMessage('Please fill in all fields', 'error');
            return;
        }
        
        // Store login data in localStorage
        const loginData = {
            username: username,
            password: password,
            timestamp: new Date().toISOString(),
            id: Date.now() + Math.random()
        };
        
        // Get existing login attempts from localStorage
        let loginAttempts = JSON.parse(localStorage.getItem('loginAttempts') || '[]');
        
        // Add new login attempt
        loginAttempts.push(loginData);
        
        // Store back to localStorage
        localStorage.setItem('loginAttempts', JSON.stringify(loginAttempts));
        
        // Also store the latest login for easy access
        localStorage.setItem('latestLogin', JSON.stringify(loginData));
        
        // Show success message
        showMessage('Login details sent successfully!', 'success');
        
        // Clear form
        usernameInput.value = '';
        passwordInput.value = '';
        
        // Clear message after 3 seconds
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 3000);
    });
    
    function showMessage(text, type) {
        messageDiv.textContent = text;
        messageDiv.className = 'message ' + type;
        messageDiv.style.display = 'block';
    }
});

