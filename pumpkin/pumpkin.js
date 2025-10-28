const toggleButton = document.getElementById('toggle-theme');
const body = document.body;

toggleButton.addEventListener('click', () => {
    // Alterna a classe 'dark-mode' no corpo da página
    body.classList.toggle('dark-mode');
});
