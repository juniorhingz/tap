// auth.js
// DOM Elements
const authForms = document.getElementById('auth-forms');
const appHeader = document.getElementById('app-header');
const appContent = document.getElementById('app-content');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const showRegisterLink = document.getElementById('show-register');
const showLoginLink = document.getElementById('show-login');
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const logoutBtn = document.getElementById('logout-btn');
const loginError = document.getElementById('login-error');
const registerError = document.getElementById('register-error');
const registerSuccess = document.getElementById('register-success');
const userNameSpan = document.getElementById('user-name');
const bannerUserName = document.getElementById('banner-user-name');

// Sample user data (in a real app, this would be stored in a database)
let users = JSON.parse(localStorage.getItem('trainingAppUsers')) || [];

// Show register form
showRegisterLink.addEventListener('click', () => {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    clearErrorMessages();
});

// Show login form
showLoginLink.addEventListener('click', () => {
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
    clearErrorMessages();
});

// Register button click
registerBtn.addEventListener('click', () => {
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    
    if (!name || !email || !password) {
        showError(registerError, 'Please fill all fields');
        return;
    }
    
    if (users.find(user => user.email === email)) {
        showError(registerError, 'Email already registered');
        return;
    }
    
    // Add new user
    users.push({ name, email, password });
    localStorage.setItem('trainingAppUsers', JSON.stringify(users));
    
    // Show success message
    registerError.style.display = 'none';
    registerSuccess.style.display = 'block';
    
    // Clear form
    document.getElementById('register-name').value = '';
    document.getElementById('register-email').value = '';
    document.getElementById('register-password').value = '';
    
    // Switch to login form after a delay
    setTimeout(() => {
        registerSuccess.style.display = 'none';
        registerForm.style.display = 'none';
        loginForm.style.display = 'block';
    }, 2000);
});

// Login button click
loginBtn.addEventListener('click', () => {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Successful login
        loginError.style.display = 'none';
        
        // Store current user in localStorage
        localStorage.setItem('trainingAppCurrentUser', JSON.stringify(user));
        
        // Show app content
        userNameSpan.textContent = user.name;
        bannerUserName.textContent = user.name;
        authForms.classList.add('hidden');
        appHeader.classList.remove('hidden');
        appContent.classList.remove('hidden');
    } else {
        showError(loginError, 'Invalid email or password');
    }
});

// Logout button click
logoutBtn.addEventListener('click', () => {
    // Remove current user from localStorage
    localStorage.removeItem('trainingAppCurrentUser');
    
    // Show auth forms
    authForms.classList.remove('hidden');
    appHeader.classList.add('hidden');
    appContent.classList.add('hidden');
    
    // Clear login form
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
    
    // Reset to login form
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
});

// Check if user is already logged in
function checkLoggedIn() {
    const currentUser = JSON.parse(localStorage.getItem('trainingAppCurrentUser'));
    
    if (currentUser) {
        userNameSpan.textContent = currentUser.name;
        bannerUserName.textContent = currentUser.name;
        authForms.classList.add('hidden');
        appHeader.classList.remove('hidden');
        appContent.classList.remove('hidden');
    }
}

// Helper function to show error messages
function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
}

// Clear error messages
function clearErrorMessages() {
    loginError.style.display = 'none';
    registerError.style.display = 'none';
    registerSuccess.style.display = 'none';
}

// Initialize the app
checkLoggedIn();