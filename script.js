document.addEventListener('DOMContentLoaded', () => {
    
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('data-section');

            navLinks.forEach(nav => nav.classList.remove('active'));
            link.classList.add('active');

            contentSections.forEach(section => {
                section.classList.toggle('active', section.id === targetId);
            });
        });
    });

    const themeSwitcher = document.getElementById('theme-switcher');
    const doc = document.documentElement;
    const currentTheme = localStorage.getItem('theme') || 'dark';
    doc.setAttribute('data-theme', currentTheme);

    themeSwitcher.addEventListener('click', () => {
        const newTheme = doc.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        doc.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    const typingElement = document.getElementById('typing-effect');
    if (typingElement) {
        const roles = ["Desenvolvedor de Software.", "Desenvolvedor Web.", "Full Stack."];
        let roleIndex = 0, charIndex = 0;

        function type() {
            if (charIndex < roles[roleIndex].length) {
                typingElement.textContent += roles[roleIndex].charAt(charIndex++);
                setTimeout(type, 100);
            } else {
                setTimeout(erase, 2000);
            }
        }

        function erase() {
            if (charIndex > 0) {
                typingElement.textContent = roles[roleIndex].substring(0, --charIndex);
                setTimeout(erase, 50);
            } else {
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(type, 500);
            }
        }
        type();
    }

    const openModalBtn = document.getElementById('open-download-modal-btn');
    const closeModalBtn = document.getElementById('close-download-modal-btn');
    const downloadModal = document.getElementById('download-modal');

    if (openModalBtn) {
        openModalBtn.addEventListener('click', () => {
            downloadModal.classList.add('active');
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            downloadModal.classList.remove('active');
        });
    }

    if (downloadModal) {
        downloadModal.addEventListener('click', (e) => {
            if (e.target === downloadModal) {
                downloadModal.classList.remove('active');
            }
        });
    }

    feather.replace();
});