document.addEventListener('DOMContentLoaded', () => {

    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    const sectionIds = ["home", "about", "projects", "services", "contact"];
    let currentSectionIndex = 0;
    let isScrolling = false;

    // =========================
    // SECTION SWITCH FUNCTION
    // =========================
    function switchSection(targetId) {

        navItems.forEach(i => {
            i.classList.toggle('active', i.getAttribute('data-target') === targetId);
        });

        sections.forEach(s => {
            s.classList.toggle('active', s.id === targetId);
        });

        currentSectionIndex = sectionIds.indexOf(targetId);
    }

    // =========================
    // NAV CLICK LOGIC
    // =========================
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const target = item.getAttribute('data-target');
            switchSection(target);
        });
    });

    // =========================
    // SCROLL UP / DOWN LOGIC
    // =========================
    window.addEventListener("wheel", (e) => {

        if (isScrolling) return;
        isScrolling = true;

        if (e.deltaY > 0) {
            // Scroll Down
            if (currentSectionIndex < sectionIds.length - 1) {
                currentSectionIndex++;
            }
        } else {
            // Scroll Up
            if (currentSectionIndex > 0) {
                currentSectionIndex--;
            }
        }

        switchSection(sectionIds[currentSectionIndex]);

        setTimeout(() => {
            isScrolling = false;
        }, 700); // matches CSS transition time
    });

    // =========================
    // TYPEWRITER EFFECT
    // =========================
    const name = "MD YASEEN";
    const el = document.getElementById("typewriter");
    let i = 0;

    function type() {
        if (i <= name.length) {
            el.textContent = name.slice(0, i);
            i++;
            setTimeout(type, 120);
        }
    }
    type();

    // =========================
    // WHATSAPP FORM HANDLER
    // =========================
    const whatsappForm = document.getElementById('whatsappForm');

    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            const phone = '917032407463';
            const text = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

            window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
        });
    }

});