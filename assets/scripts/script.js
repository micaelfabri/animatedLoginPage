const container = document.getElementById('container');
const registerBtn = document.getElementById('register-button');
const loginBtn = document.getElementById('login-button');

registerBtn.addEventListener('click', () => {
    container.classList.add('active');
});

loginBtn.addEventListener('click', () => {
    container.classList.remove('active');
});
