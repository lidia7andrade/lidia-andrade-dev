const navLinks = document.querySelectorAll('.nav__container a');
const sections = document.querySelectorAll('.content-section');
const contenedor = document.querySelector('.projects-content-section');

navLinks.forEach(link => {

    link.addEventListener("click", function (e) {
        e.preventDefault();
        const sectionId = this.dataset.section;

        /* Remove active class from nav */
        navLinks.forEach(link => {
            link.parentElement.classList.remove("active");
        });

        /* activate nav */
        this.parentElement.classList.add("active");

        /* Hide sections */
        sections.forEach(section => {
            section.classList.remove("active");
        });

        /* Show section */
        const activeSection = document.getElementById(sectionId);
        activeSection.classList.add("active");

    });

});

document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const parent = header.parentElement;
        parent.classList.toggle('active');
    });
});


contenedor.addEventListener('scroll', function() {
    const indicator = document.querySelector('.projects__scroll-indicator');
    if(indicator === null) return;
    if (contenedor.scrollTop > 50) {
      indicator.classList.add('hidden');
    } else {
      indicator.classList.remove('hidden');
    }
});