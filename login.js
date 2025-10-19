document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const nameInput = document.getElementById('name');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const userName = nameInput.value.trim();
            if (userName) {
                localStorage.setItem('mbti_user_name', userName);
                window.location.href = 'test.html';
            }
        });
    }
});
