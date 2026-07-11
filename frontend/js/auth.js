const AUTH_API = `${window.location.origin}/Netflix/backend/api/auth.php?action=login`;

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signin-form');
    const message = document.getElementById('auth-msg');

    form?.addEventListener('submit', async (event) => {
        event.preventDefault();

        const email = document.getElementById('email')?.value?.trim();
        const password = document.getElementById('password')?.value ?? '';

        message.textContent = 'Signing in...';
        message.className = 'auth-msg';

        try {
            const response = await fetch(AUTH_API, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                message.textContent = result.message || 'Sign in failed';
                message.className = 'auth-msg error';
                return;
            }

            localStorage.setItem('netflixUser', JSON.stringify(result.user));
            message.textContent = `Welcome ${result.user.first_name || result.user.email}! Redirecting...`;
            message.className = 'auth-msg success';

            setTimeout(() => {
                window.location.href = 'index.html';
            }, 900);
        } catch {
            message.textContent = 'Unable to reach server. Check Apache/MySQL and try again.';
            message.className = 'auth-msg error';
        }
    });
});
