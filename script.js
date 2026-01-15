// Navigasi Aktif saat Scroll
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute("id");
        }
    });

    navLi.forEach((a) => {
        a.classList.remove("active");
        if (a.getAttribute("href").includes(current)) {
            a.classList.add("active");
        }
    });
});

// Animasi Sederhana saat elemen masuk layar (Reveal Effect)
const revealElements = document.querySelectorAll(".card, h2, p");

const revealOnScroll = () => {
    for (let i = 0; i < revealElements.length; i++) {
        let windowHeight = window.innerHeight;
        let revealTop = revealElements[i].getBoundingClientRect().top;
        let revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            revealElements[i].style.opacity = "1";
            revealElements[i].style.transform = "translateY(0)";
            revealElements[i].style.transition = "1s all ease";
        }
    }
};

// Inisialisasi gaya awal untuk animasi reveal
revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
});

window.addEventListener("scroll", revealOnScroll);