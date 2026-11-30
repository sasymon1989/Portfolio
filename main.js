document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu ---
    const hamb = document.getElementById('hamburger');
    const menu = document.getElementById('mobileMenu');
    let isOpen = false;

    function showHide() {
        if (!menu) return;

        if (isOpen) {
            menu.style.maxHeight = '0px';
            menu.style.opacity = '0';
            console.log('Menu is closed.');
        } else {
            menu.style.maxHeight = '100vh';
            menu.style.opacity = '1';
            console.log('Menu is open.');
        }
        isOpen = !isOpen;
    }

    if (hamb && menu) {
        hamb.addEventListener('click', showHide);

        const links = document.querySelectorAll('.menuItem');
        links.forEach(link => {
            link.addEventListener('click', () => {
                if (isOpen) showHide(); // Only toggle if the menu is currently open
            });
        });
    }

    // --- Skill Lightbox ---
    const skillLightbox = document.getElementById('skillLightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const closeLightboxButton = document.querySelector('.lightbox-close');

    if (skillLightbox && lightboxImage && closeLightboxButton) {
        document.querySelectorAll('[data-lightbox]').forEach((link) => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                const thumbnail = link.querySelector('img');
                lightboxImage.src = link.href;
                lightboxImage.alt = thumbnail ? thumbnail.alt : '';
                skillLightbox.classList.add('is-open');
                skillLightbox.setAttribute('aria-hidden', 'false');
                document.body.classList.add('lightbox-active');
                closeLightboxButton.focus();
            });
        });

        function closeSkillLightbox() {
            skillLightbox.classList.remove('is-open');
            skillLightbox.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('lightbox-active');
            lightboxImage.src = '';
        }

        closeLightboxButton.addEventListener('click', closeSkillLightbox);

        skillLightbox.addEventListener('click', (event) => {
            if (event.target === skillLightbox || event.target === lightboxImage) {
                closeSkillLightbox();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape' && skillLightbox.classList.contains('is-open')) {
                closeSkillLightbox();
            }
        });
    }
});
