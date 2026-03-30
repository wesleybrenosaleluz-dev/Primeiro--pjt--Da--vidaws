document.addEventListener('DOMContentLoaded', () => {
    const profiles = document.querySelectorAll('.profile');

    profiles.forEach(profile => {
        profile.style.cursor = 'pointer';

        profile.addEventListener('click', () => {
            const img = profile.querySelector('img');
            const name = profile.querySelector('figcaption')?.textContent?.trim();

            if (img && name) {
                localStorage.setItem('perfilAtivoNome', name);
                localStorage.setItem('perfilAtivoImagem', img.src);
            }

            // Redireciona para a página de catálogo
            window.location.href = 'catalogo/catalogo.html';
        });
    });
});