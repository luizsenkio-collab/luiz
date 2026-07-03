document.addEventListener("DOMContentLoaded", function () {
    const sections = document.querySelectorAll(".content-section");
    const navLinks = document.querySelectorAll(".nav-link");
    const navHeight = document.getElementById("main-nav").offsetHeight;

    // 1. Correção do Clique do Menu (Scroll Sem Erros de Altura)
    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const targetPosition = targetSection.offsetTop - navHeight - 10;
                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // 2. Scroll Spy Melhorado (Atualização precisa ao rolar a página)
    function updateActiveMenu() {
        let scrollPosition = window.scrollY + navHeight + 40;
        let currentSectionId = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        // Caso esteja totalmente no topo, força a primeira seção a ficar ativa
        if (window.scrollY < 50) {
            currentSectionId = sections[0].getAttribute("id");
        }

        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active");
            }
        });
    }

    // Executa na rolagem e na inicialização da página
    window.addEventListener("scroll", updateActiveMenu);
    updateActiveMenu();
});
