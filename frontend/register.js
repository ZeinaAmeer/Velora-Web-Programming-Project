
const form = document.getElementById('registerForm');
const name = document.getElementById('name');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const message = document.getElementById('message');

function showMessage(text, color) {
  message.textContent = text;
  message.style.color = color;
}

function setupPasswordToggle(input, button) {
  button.addEventListener('click', () => {
    const hidden = input.type === 'password';
    input.type = hidden ? 'text' : 'password';
    button.textContent = hidden ? 'HIDE' : 'SHOW';
  });
}

setupPasswordToggle(
  password,
  document.getElementById('showPasswordBtn')
);

setupPasswordToggle(
  confirmPassword,
  document.getElementById('showConfirmBtn')
);

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const userName = name.value.trim();
  const userEmail = email.value.trim().toLowerCase();
  const userPassword = password.value;

  if (!userName || !userEmail || !userPassword || !confirmPassword.value) {
    showMessage('Please fill in all fields.', '#e08a8a');
    return;
  }

  if (userPassword.length < 8) {
    showMessage('Password must be at least 8 characters.', '#e08a8a');
    return;
  }

  if (userPassword !== confirmPassword.value) {
    showMessage('Passwords do not match.', '#e08a8a');
    return;
  }

  showMessage('Creating your account...', '#b9b3ad');

  try {
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: userName,
        email: userEmail,
        password: userPassword
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Could not create your account.');
    }

    showMessage('Account created successfully! Redirecting...', '#8fc79a');

    setTimeout(() => {
      window.location.href = 'login.html';
    }, 1200);

  } catch (error) {
    showMessage(error.message || 'Something went wrong. Please try again.', '#e08a8a');
  }
});
