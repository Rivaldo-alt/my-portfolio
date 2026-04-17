const themeToggle = document.getElementById('themeToggle');
const projectToggles = document.querySelectorAll('.project-toggle');
const currentYear = document.getElementById('currentYear');

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
    } else {
        setTheme('dark');
    }
}

function toggleProjectCard(button) {
    const card = button.closest('.project-card');
    const expanded = card.classList.toggle('expanded');
    button.setAttribute('aria-expanded', expanded);
    button.textContent = expanded ? 'Hide details' : 'View details';
}

themeToggle.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
});

projectToggles.forEach((button) => {
    button.addEventListener('click', () => toggleProjectCard(button));
});

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

loadTheme();
