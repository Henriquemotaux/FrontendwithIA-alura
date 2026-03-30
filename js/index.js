// Script para armazenar o perfil ativo no localStorage e gerenciar tema

document.addEventListener('DOMContentLoaded', () => {
    // Código para perfis
    const profileLinks = document.querySelectorAll('.profile a');

    profileLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            // Obtém o nome e a imagem do perfil clicado
            const figcaption = link.querySelector('figcaption');
            const img = link.querySelector('img');

            if (figcaption && img) {
                const nome = figcaption.textContent;
                const imagem = img.src;

                // Armazena no localStorage
                localStorage.setItem('perfilAtivoNome', nome);
                localStorage.setItem('perfilAtivoImagem', imagem);
            }
        });
    });

    // Código para tema
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const themeLabel = document.getElementById('theme-label');

    const setTheme = (mode) => {
        document.body.classList.toggle('light-mode', mode === 'light');
        document.body.classList.toggle('dark-mode', mode === 'dark');

        if (mode === 'light') {
            themeIcon.textContent = '🙈';
            themeLabel.textContent = 'Modo claro';
            themeToggle.setAttribute('aria-label', 'Ativar modo escuro');
            themeToggle.title = 'Ativar modo escuro';
        } else {
            themeIcon.textContent = '👁️';
            themeLabel.textContent = 'Modo escuro';
            themeToggle.setAttribute('aria-label', 'Ativar modo claro');
            themeToggle.title = 'Ativar modo claro';
        }

        localStorage.setItem('theme-preference', mode);
    };

    const preferredTheme = localStorage.getItem('theme-preference') || 'dark';
    setTheme(preferredTheme);

    themeToggle.addEventListener('click', () => {
        const nextTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
        setTheme(nextTheme);
    });
});