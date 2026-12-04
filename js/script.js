
/* =========================================
   MIVRA ADVISORY - JAVASCRIPT
========================================= */


/* =========================================
   CONFIGURACIÓN GENERAL
========================================= */

// IMPORTANTE:
// Ingresar el número con código de país.
// Uruguay = 598
// Ejemplo ficticio: 59899123456

const WHATSAPP_NUMBER = "59898195104";

// Mensaje inicial compartido por WhatsApp y formulario.

const WHATSAPP_MESSAGE = "Hola, quiero más info";


/* =========================================
   INICIALIZACIÓN
========================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       WHATSAPP
    ===================================== */

    const whatsappLinks = document.querySelectorAll(".whatsapp-link");

    const whatsappURL =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(WHATSAPP_MESSAGE);

    whatsappLinks.forEach(function (link) {

        link.href = whatsappURL;

    });


    /* =====================================
       MENÚ RESPONSIVE
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");

    const mainNav = document.getElementById("mainNav");

    if (menuToggle && mainNav) {

        menuToggle.addEventListener("click", function () {

            const isOpen = mainNav.classList.toggle("active");

            menuToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Cerrar menú" : "Abrir menú"
            );

        });


        // Cerrar el menú al seleccionar una sección.

        mainNav.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                mainNav.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute("aria-label", "Abrir menú");

            });

        });

    }


    /* =====================================
       ANIMACIÓN SCROLL FADE IN
    ===================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            function (entries, observerInstance) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.10,
                rootMargin: "0px 0px -35px 0px"
            }

        );

        revealElements.forEach(function (element) {

            observer.observe(element);

        });

    } else {

        // Compatibilidad con navegadores antiguos.

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    /* =====================================
       FORMULARIO - MENSAJE PREDEFINIDO
    ===================================== */

    const prefillCheckbox = document.getElementById("prefillMessage");

    const messageField = document.getElementById("message");


    if (prefillCheckbox && messageField) {

        prefillCheckbox.addEventListener("change", function () {

            if (prefillCheckbox.checked) {

                messageField.value = WHATSAPP_MESSAGE;

            } else {

                if (messageField.value === WHATSAPP_MESSAGE) {

                    messageField.value = "";

                }

            }

        });

    }


    /* =====================================
       CTA DE CADA SERVICIO
    ===================================== */

    const serviceLinks = document.querySelectorAll("[data-service]");

    serviceLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            const service = link.dataset.service;

            if (messageField) {

                messageField.value =
                    WHATSAPP_MESSAGE + ". Me interesa: " + service + ".";

            }

        });

    });


    /* =====================================
       AÑO AUTOMÁTICO EN FOOTER
    ===================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {

        currentYear.textContent = new Date().getFullYear();

    }


    /* =====================================
       FAQ - ACORDEÓN
       Permite mantener una pregunta abierta
       a la vez.
    ===================================== */

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach(function (item) {

        item.addEventListener("toggle", function () {

            if (item.open) {

                faqItems.forEach(function (otherItem) {

                    if (otherItem !== item) {

                        otherItem.open = false;

                    }

                });

            }

        });

    });


});
