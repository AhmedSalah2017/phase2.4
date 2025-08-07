document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const container = document.getElementById('container');
    const registerContainer = document.getElementById('register-container');
    const loginContainer = document.getElementById('login-container');
    const profileContainer = document.getElementById('profile-container');
    const signUpButton = document.getElementById('signUp');
    const signInButton = document.getElementById('signIn');
    const registrationForm = document.getElementById('registration-form');
    const loginForm = document.getElementById('login-form');
    const logoutButton = document.getElementById('logout-btn');
    const profileName = document.getElementById('profile-name');
    const profileEmail = document.getElementById('profile-email');
    const regError = document.getElementById('reg-error');
    const loginError = document.getElementById('login-error');

    // Event Listeners
    signUpButton.addEventListener('click', () => {
        container.classList.add('right-panel-active');
    });

    signInButton.addEventListener('click', () => {
        container.classList.remove('right-panel-active');
    });

    registrationForm.addEventListener('submit', handleRegistration);
    loginForm.addEventListener('submit', handleLogin);
    logoutButton.addEventListener('click', handleLogout);

    // Check if user is already logged in
    checkAuthStatus();

    // Functions
    function handleRegistration(e) {
        e.preventDefault();
        
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim();
        const password = document.getElementById('reg-password').value;
        
        // Validate inputs
        if (!name || !email || !password) {
            regError.textContent = 'All fields are required';
            return;
        }

        // Check if email already exists
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const emailExists = users.some(user => user.email === email);
        
        if (emailExists) {
            regError.textContent = 'Email already registered';
            return;
        }

        // Create new user
        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        // Log the user in
        sessionStorage.setItem('currentUser', JSON.stringify(newUser));
        showProfile(newUser);
    }

    function handleLogin(e) {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        
        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            showProfile(user);
        } else {
            loginError.textContent = 'Invalid email or password';
        }
    }

    function handleLogout() {
        sessionStorage.removeItem('currentUser');
        container.classList.remove('profile-active');
        container.classList.remove('right-panel-active');
        loginForm.reset();
        registrationForm.reset();
        loginError.textContent = '';
        regError.textContent = '';
    }

    function checkAuthStatus() {
        const user = JSON.parse(sessionStorage.getItem('currentUser'));
        if (user) {
            showProfile(user);
        }
    }

    function showProfile(user) {
        profileName.textContent = user.name;
        profileEmail.textContent = user.email;
        container.classList.add('profile-active');
    }
});