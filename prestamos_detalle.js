document.documentElement.classList.add("js");

function setLang(lang) {
    const idioma = lang === "en" ? "en" : "es";

    document.querySelectorAll("[data-es][data-en]").forEach((elemento) => {
        if (elemento.querySelector("[data-es][data-en]")) return;
        elemento.textContent = elemento.dataset[idioma];
    });

    document.querySelectorAll("[data-lang]").forEach((boton) => {
        const activo = boton.dataset.lang === idioma;
        boton.classList.toggle("active", activo);
        boton.setAttribute("aria-pressed", String(activo));
    });

    document.querySelectorAll("[data-es-label][data-en-label]").forEach((elemento) => {
        elemento.setAttribute("aria-label", idioma === "es" ? elemento.dataset.esLabel : elemento.dataset.enLabel);
    });

    document.documentElement.lang = idioma;
    localStorage.setItem("lang", idioma);
}

function iniciarIdioma() {
    setLang(localStorage.getItem("lang") || "es");

    document.querySelectorAll("[data-lang]").forEach((boton) => {
        boton.addEventListener("click", () => setLang(boton.dataset.lang));
    });
}

function iniciarMenu() {
    const boton = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".main-nav");
    if (!boton || !menu) return;

    const cerrar = () => {
        boton.setAttribute("aria-expanded", "false");
        menu.classList.remove("open");
        document.body.classList.remove("nav-open");
    };

    boton.addEventListener("click", () => {
        const abierto = boton.getAttribute("aria-expanded") === "true";
        boton.setAttribute("aria-expanded", String(!abierto));
        menu.classList.toggle("open", !abierto);
        document.body.classList.toggle("nav-open", !abierto);
    });

    menu.addEventListener("click", (evento) => {
        if (evento.target.closest("a")) cerrar();
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") cerrar();
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) cerrar();
    });
}

function iniciarAnimaciones() {
    const elementos = document.querySelectorAll(".reveal");

    if (!("IntersectionObserver" in window)) {
        elementos.forEach((elemento) => elemento.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            entrada.target.classList.add("visible");
            observer.unobserve(entrada.target);
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px" });

    elementos.forEach((elemento) => observer.observe(elemento));
}

function iniciarProgreso() {
    const barra = document.querySelector(".reading-progress");
    const volverArriba = document.querySelector(".back-to-top");

    const actualizar = () => {
        const recorrible = document.documentElement.scrollHeight - window.innerHeight;
        const porcentaje = recorrible > 0 ? (window.scrollY / recorrible) * 100 : 0;

        if (barra) barra.style.width = `${Math.min(100, Math.max(0, porcentaje))}%`;
        volverArriba?.classList.toggle("visible", window.scrollY > 520);
    };

    window.addEventListener("scroll", actualizar, { passive: true });
    actualizar();

    volverArriba?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

document.addEventListener("DOMContentLoaded", () => {
    iniciarIdioma();
    iniciarMenu();
    iniciarAnimaciones();
    iniciarProgreso();
});
