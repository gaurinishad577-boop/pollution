document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = (document.getElementById('email') || {}).value || '';
        const password = (document.getElementById('password') || {}).value || '';

        if (!email.trim() || !password) {
            alert('Please fill all fields');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Placeholder for real auth; show success for now
        alert('Login Successful');
        loginForm.reset();
        // Optionally redirect to dashboard
        // window.location.href = 'dashboard.html';
    });
});