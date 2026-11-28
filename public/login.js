const form = document.querySelector('#loginForm');
const message = document.querySelector('#loginMessage');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  message.textContent = 'Signing in…';
  const data = Object.fromEntries(new FormData(form));
  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin',
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Login failed.');
    window.location.href = '/admin.html';
  } catch (error) {
    message.textContent = error.message;
  }
});
