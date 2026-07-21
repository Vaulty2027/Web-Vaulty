// ============================================
// IDIOMA
// ============================================

function setLang(lang) {

    document.querySelectorAll("[data-es][data-en]").forEach(el => {

        if (el.querySelector("[data-es][data-en]")) return;

        el.textContent = el.dataset[lang];

    });

    document.querySelectorAll("[data-img-es][data-img-en]").forEach(img => {

        img.src = (lang === "es")
            ? img.dataset.imgEs
            : img.dataset.imgEn;

    });

    document.querySelectorAll(".language-switcher img").forEach(img => {
        img.classList.remove("active");
    });

    const bandera = document.querySelector(
        `.language-switcher img[alt="${lang === "es" ? "ES" : "EN"}"]`
    );

    if (bandera) bandera.classList.add("active");

    document.documentElement.lang = lang;

    localStorage.setItem("lang", lang);

}

// ============================================
// DOM READY
// ============================================

document.addEventListener("DOMContentLoaded", () => {

    setLang(localStorage.getItem("lang") || "es");

    setActiveNavLink();

    iniciarAnimaciones();

});

// ============================================
// DROPDOWN
// ============================================

document.querySelectorAll(".nav-item.dropdown").forEach(item => {

    let timer;

    item.addEventListener("mouseenter", () => {

        clearTimeout(timer);

        item.classList.add("open");

    });

    item.addEventListener("mouseleave", () => {

        timer = setTimeout(() => {

            item.classList.remove("open");

        },150);

    });

    const trigger = item.querySelector(":scope > a");

    if(trigger){

        trigger.addEventListener("click",e=>{

            const touch = window.matchMedia("(hover:none)").matches;

            if(touch){

                e.preventDefault();

                document.querySelectorAll(".nav-item.dropdown.open").forEach(menu=>{

                    if(menu!==item){

                        menu.classList.remove("open");

                    }

                });

                item.classList.toggle("open");

            }

        });

    }

});

document.addEventListener("click",e=>{

    if(!e.target.closest(".nav-item.dropdown")){

        document.querySelectorAll(".nav-item.dropdown.open").forEach(menu=>{

            menu.classList.remove("open");

        });

    }

});

document.addEventListener("keydown",e=>{

    if(e.key==="Escape"){

        document.querySelectorAll(".nav-item.dropdown.open").forEach(menu=>{

            menu.classList.remove("open");

        });

    }

});

// ============================================
// HEADER SCROLL
// ============================================

window.addEventListener("scroll",()=>{

    const header=document.getElementById("header");

    if(header){

        header.classList.toggle("scrolled",window.scrollY>50);

    }

});

// ============================================
// LINK ACTIVO
// ============================================

function setActiveNavLink(){

    const pagina=(window.location.pathname.split("/").pop() || "index.html").toLowerCase();

    document.querySelectorAll("nav a").forEach(link=>{

        link.classList.remove("active");

    });

    // Buscar coincidencia exacta

    let activo=document.querySelector(`nav a[href="${pagina}"]`);

    // Buscar por prefijo

    if(!activo){

        const prefijo=pagina.split("_")[0];

        activo=document.querySelector(`nav a[href^="${prefijo}_"], nav a[href="${prefijo}.html"]`);

    }

    if(activo){

        activo.classList.add("active");

        const padre=activo.closest(".nav-item");

        if(padre){

            const principal=padre.querySelector(":scope > a");

            if(principal){

                principal.classList.add("active");

            }

        }

    }

}

// ============================================
// ANIMACIONES
// ============================================

function iniciarAnimaciones(){

    const observer=new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.style.opacity="1";

                entry.target.style.transform="translateY(0)";

                entry.target.style.transition="all .6s ease";

                observer.unobserve(entry.target);

            }

        });

    },{

        threshold:.15

    });

    document.querySelectorAll(".tipo-card,.quien-item,.topic-card").forEach(el=>{

        el.style.opacity="0";

        el.style.transform="translateY(35px)";

        observer.observe(el);

    });

}